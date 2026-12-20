#!/usr/bin/env bash
set -Eeuo pipefail


if [[ "${GITHUB_ACTIONS:-}" != "true" ]]; then
    echo "Dieses Skript ist nur fuer GitHub Actions vorgesehen." >&2
    exit 1
fi

modus="${1:-}"

case "$modus" in
    http)
        datei=compose.smoke.yaml
        basis=http://127.0.0.1:8088
        secure=FALSE
        ;;
    tls)
        datei=compose.tls.yaml
        basis=https://edameh.localhost:8443
        secure=TRUE
        ;;
    *)
        echo "Aufruf: bash scripts/ci-smoke.sh http|tls" >&2
        exit 1
        ;;
esac


umask 077
temp="$(mktemp -d)"
projekt="edameh-ci-${GITHUB_RUN_ID}-${GITHUB_RUN_ATTEMPT}-${modus}"

compose() {
    docker compose -p "$projekt" --env-file "$temp/test.env" -f "$datei" "$@"
}

aufraeumen() {
    local ergebnis=$?
    trap - EXIT
    set +e

    if (( ergebnis != 0 )); then
        compose ps -a
        compose logs --no-color --tail=80
    fi

    compose down --volumes --remove-orphans
    local aufraeumstatus=$?
    rm -rf -- "$temp"

    if (( ergebnis == 0 && aufraeumstatus != 0 )); then
        ergebnis=$aufraeumstatus
    fi

    exit "$ergebnis"
}

trap aufraeumen EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

passwort="$(openssl rand -hex 24)"

cat > "$temp/test.env" <<EOF
SMOKE_DB_NAME=edameh_ci
SMOKE_DB_USER=edameh_ci
SMOKE_DB_PASSWORD=$passwort
TLS_DB_PASSWORD=$passwort
EOF


compose config --quiet
compose build
compose up -d --no-build --wait --wait-timeout 240
compose ps

# Der TLS-Test vertraut nur der CA dieses Test-Containers.
curl_optionen=(--silent --show-error --noproxy '*' --connect-timeout 3 --max-time 20)

if [[ "$modus" == "tls" ]]; then
    for versuch in {1..30}; do
        if compose cp frontend:/data/caddy/pki/authorities/local/root.crt "$temp/root.crt" 2>/dev/null \
                && [[ -s "$temp/root.crt" ]]; then
            break
        fi
        sleep 2
    done

    test -s "$temp/root.crt"
    curl_optionen+=(--cacert "$temp/root.crt" --resolve edameh.localhost:8443:127.0.0.1)
fi


bereit=false
for versuch in {1..60}; do
    if curl "${curl_optionen[@]}" --max-time 5 --fail \
            "$basis/api/kategorien" >/dev/null 2>&1; then
        bereit=true
        break
    fi
    sleep 2
done
[[ "$bereit" == "true" ]]


touch "$temp/cookies.txt"

anfrage() {
    local erwartet="$1" methode="$2" pfad="$3"
    shift 3

    local status
    status="$(curl "${curl_optionen[@]}" \
        --request "$methode" \
        --cookie "$temp/cookies.txt" \
        --cookie-jar "$temp/cookies.txt" \
        --dump-header "$temp/headers" \
        --output "$temp/body" \
        --write-out '%{http_code}' \
        "$@" "$basis$pfad")"

    echo "$modus $methode $pfad -> $status (erwartet: $erwartet)"
    [[ "$status" == "$erwartet" ]]
}

csrf_token() {
    awk -F '\t' '$6 == "XSRF-TOKEN" { print $7 }' "$temp/cookies.txt"
}

pruefe_html_header() {

    grep -qiE '^X-Frame-Options:[[:space:]]*DENY[[:space:]]*$' "$temp/headers"

    grep -qiE '^X-Content-Type-Options:[[:space:]]*nosniff[[:space:]]*$' "$temp/headers"

    grep -qiE '^Referrer-Policy:[[:space:]]*no-referrer[[:space:]]*$' "$temp/headers"

    grep -qiE '^Cache-Control:[[:space:]]*no-store[[:space:]]*$' "$temp/headers"

    grep -qiE "^Content-Security-Policy:[[:space:]]*frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'[[:space:]]*$" "$temp/headers"

    echo "HTML-Sicherheitsheader vorhanden ($modus)."
}

anfrage 200 GET /
pruefe_html_header
grep -q '<div id="root">' "$temp/body"
cp "$temp/body" "$temp/index.html"

anfrage 200 GET /nachrichten/1
pruefe_html_header
cmp "$temp/index.html" "$temp/body"

anfrage 200 GET /index.html
pruefe_html_header
cmp "$temp/index.html" "$temp/body"

asset="$(grep -oE 'src="/assets/[^"]+\.js"' "$temp/index.html" \
    | sed -n '1{s/^src="//;s/"$//;p;}')"
test -n "$asset"
anfrage 200 GET "$asset"
grep -qiE '^Content-Type:[[:space:]]*(application|text)/javascript' "$temp/headers"
anfrage 404 GET /assets/fehlt-ci.js
anfrage 404 GET /api


anfrage 200 GET /api/kategorien
jq -e 'type == "array" and length > 0' "$temp/body" >/dev/null

anfrage 200 GET /api/anzeigen
jq -e '.content | type == "array"' "$temp/body" >/dev/null

anfrage 401 GET /api/benutzer/ich
anfrage 401 GET /api/unterhaltungen/ungelesen


jq -n --arg p "$(openssl rand -hex 20)" '{
    eMail: "smoke@example.com",
    anzeigename: "CI Smoke",
    passwort: $p,
    passwortBestaetigung: $p
}' > "$temp/registrierung.json"

anfrage 403 POST /api/registrierung \
    -H 'Content-Type: application/json' \
    --data-binary "@$temp/registrierung.json"

anfrage 200 GET /api/csrf
token="$(csrf_token)"
test -n "$token"

anfrage 201 POST /api/registrierung \
    -H 'Content-Type: application/json' \
    -H "X-XSRF-TOKEN: $token" \
    --data-binary "@$temp/registrierung.json"

konto_id="$(jq -er '.id | select(type == "number" and . > 0)' "$temp/body")"


awk -F '\t' -v secure="$secure" '
    $6 == "JSESSIONID" && $4 == secure && $1 ~ /^#HttpOnly_/ { session=1 }
    $6 == "XSRF-TOKEN" && $4 == secure && $1 !~ /^#HttpOnly_/ { csrf=1 }
    END { exit !(session && csrf) }
' "$temp/cookies.txt"

anfrage 200 GET /api/benutzer/ich
jq -e --argjson id "$konto_id" '.id == $id' "$temp/body" >/dev/null

anfrage 200 GET /api/unterhaltungen/ungelesen
jq -e '.ungelesen == false' "$temp/body" >/dev/null


anfrage 200 GET /api/csrf
token="$(csrf_token)"
test -n "$token"


anfrage 409 POST /api/abmeldung -H "X-XSRF-TOKEN: $token"
jq -e '.code == "SESSION_CHANGED"' "$temp/body" >/dev/null

anfrage 204 POST /api/abmeldung \
    -H "X-XSRF-TOKEN: $token" \
    -H "X-Edameh-Benutzer: $konto_id"

anfrage 401 GET /api/benutzer/ich

echo "Smoke-Test ($modus) erfolgreich."
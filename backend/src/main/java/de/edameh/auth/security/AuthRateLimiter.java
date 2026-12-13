package de.edameh.auth.security;

import de.edameh.auth.exception.ZuVieleAuthAnfragenException;

import java.time.Duration;
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import java.util.function.LongSupplier;

public final class AuthRateLimiter {


    private static final Duration FENSTER =
            Duration.ofMinutes(1);

    private final boolean aktiviert;
    private final int ipMax;
    private final int kontoMax;
    private final int globalMax;
    private final LongSupplier nanoZeit;

    private final Deque<Versuch> versuche =
            new ArrayDeque<>();

    private final Map<String, Integer> ipZaehler =
            new HashMap<>();

    private final Map<String, Integer> kontoZaehler =
            new HashMap<>();

    public AuthRateLimiter(
            boolean aktiviert,
            int ipMax,
            int kontoMax,
            int globalMax,
            LongSupplier nanoZeit
    ) {

        if (ipMax < 1 || kontoMax < 1 || globalMax < 1) {

            throw new IllegalArgumentException(
                    "Rate-Limit-Grenzen müssen positiv sein."
            );
        }

        this.aktiviert = aktiviert;
        this.ipMax = ipMax;
        this.kontoMax = kontoMax;
        this.globalMax = globalMax;
        this.nanoZeit = nanoZeit;
    }


    /**
     * Prüft und reserviert einen Versuch
     * in einem gleitenden Zeitfenster.
     */
    public synchronized void pruefe(
            String ip,
            String email
    ) {

        if (!aktiviert) {
            return;
        }

        long jetzt = nanoZeit.getAsLong();

        entferneAbgelaufeneVersuche(jetzt);

        String konto = email.toLowerCase(Locale.ROOT);

        if (versuche.size() >= globalMax
                || ipZaehler.getOrDefault(ip, 0) >= ipMax
                || kontoZaehler.getOrDefault(konto, 0) >= kontoMax) {

            throw new ZuVieleAuthAnfragenException(
                    FENSTER.toSeconds()
            );
        }

        versuche.addLast(
                new Versuch(ip, konto, jetzt)
        );

        /*
         int anzahl = ipZaehler.getOrDefault(ip, 0);
         ipZaehler.put(ip, anzahl + 1);
         */
        ipZaehler.merge(ip, 1, Integer::sum);

        kontoZaehler.merge(konto, 1, Integer::sum);
    }

    private void entferneAbgelaufeneVersuche(long jetzt) {

        while (!versuche.isEmpty()
                && jetzt - versuche.getFirst().zeitpunkt()
                >= FENSTER.toNanos()) {

            Versuch alt = versuche.removeFirst();

            verringere(ipZaehler, alt.ip());

            verringere(kontoZaehler, alt.konto());
        }
    }

    private void verringere(
            Map<String, Integer> zaehler,
            String schluessel
    ) {

        zaehler.computeIfPresent(
                schluessel,
                (key, anzahl) ->
                        anzahl == 1 ? null : anzahl - 1
        );
    }

    private record Versuch(
            String ip,
            String konto,
            long zeitpunkt
    ) {
    }


}

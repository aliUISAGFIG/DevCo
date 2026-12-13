package de.edameh.auth;

import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.Locale;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest(
        webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT
)
@ActiveProfiles(
        value = "prod",
        inheritProfiles = false
)
class ProdProfilIntegrationTest
        extends AbstractPostgresIntegrationTest {

    @LocalServerPort
    private int port;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    private final HttpClient client = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(10))
            .version(HttpClient.Version.HTTP_1_1)
            .build();

    /**
     * Prüft die Cookie-Sicherheit und den Session-Zugriff
     * mit einem echten eingebetteten Webserver.
     */
    @Test
    void productionCookiesSindSicher() throws Exception {

        String email = "prod-test-"
                + UUID.randomUUID()
                + "@example.com";

        try {

            var csrfAntwort = client.send(
                    anfrage("/api/csrf")
                            .GET()
                            .build(),
                    HttpResponse.BodyHandlers.ofString()
            );

            assertEquals(200, csrfAntwort.statusCode());

            String csrfCookie = cookie(
                    csrfAntwort,
                    "XSRF-TOKEN"
            );

            pruefeSichereCookieAttribute(csrfCookie);

            assertFalse(
                    csrfCookie.toLowerCase(Locale.ROOT)
                            .contains("httponly")
            );

            String csrfPaar = csrfCookie.split(";", 2)[0];

            String csrfToken = csrfPaar.split("=", 2)[1];

            // Registriert einen Benutzer über den echten HTTP-Endpunkt.
            String json = """
                    {
                        "eMail": "%s",
                        "anzeigename": "ProductionTester",
                        "passwort": "TestPasswort123",
                        "passwortBestaetigung": "TestPasswort123"
                    }
                    """.formatted(email);

            var registrierung = client.send(
                    anfrage("/api/registrierung")

                            .header(
                                    "Origin",
                                    "https://edameh.example"
                            )

                            .header("Cookie", csrfPaar)

                            .header(
                                    "X-XSRF-TOKEN",
                                    csrfToken
                            )

                            .header(
                                    "Content-Type",
                                    "application/json"
                            )

                            .POST(
                                    HttpRequest.BodyPublishers
                                            .ofString(json)
                            )

                            .build(),

                    HttpResponse.BodyHandlers.ofString()
            );

            assertEquals(
                    201,
                    registrierung.statusCode(),
                    registrierung.body()
            );

            String sessionCookie = cookie(
                    registrierung,
                    "JSESSIONID"
            );

            pruefeSichereCookieAttribute(sessionCookie);

            assertTrue(
                    sessionCookie.toLowerCase(Locale.ROOT)
                            .contains("httponly")
            );

            // Prüft den Zugriff mit der erzeugten Session.
            var eigeneDaten = client.send(
                    anfrage("/api/benutzer/ich")

                            .header(
                                    "Cookie",
                                    sessionCookie.split(";", 2)[0]
                            )

                            .GET()
                            .build(),

                    HttpResponse.BodyHandlers.ofString()
            );

            assertEquals(200, eigeneDaten.statusCode());

            assertTrue(
                    eigeneDaten.body().contains(email)
            );

        } finally {

            // Entfernt ausschließlich die Daten dieses Tests.
            jdbcTemplate.update("""
                    DELETE FROM profile
                    WHERE benutzer_id IN (
                        SELECT id
                        FROM benutzer
                        WHERE e_mail = ?
                    )
                    """, email);

            jdbcTemplate.update("""
                    DELETE FROM benutzer
                    WHERE e_mail = ?
                    """, email);
        }
    }

    /**
     * Simuliert die Header eines vertrauenswürdigen Reverse Proxys.
     */
    private HttpRequest.Builder anfrage(String pfad) {

        return HttpRequest.newBuilder(
                        URI.create(
                                "http://127.0.0.1:" + port + pfad
                        )
                )

                .timeout(Duration.ofSeconds(20))

                .header("X-Forwarded-Proto", "https")

                .header("X-Forwarded-Host", "edameh.example")

                .header("X-Forwarded-Port", "443")

                .header("X-Forwarded-For", "198.51.100.40");
    }

    private String cookie(
            HttpResponse<String> antwort,
            String name
    ) {

        return antwort.headers()
                .allValues("Set-Cookie")
                .stream()

                .filter(wert ->
                        wert.startsWith(name + "=")
                )

                .findFirst()
                .orElseThrow();
    }

    private void pruefeSichereCookieAttribute(String cookie) {

        String wert = cookie.toLowerCase(Locale.ROOT);

        assertTrue(wert.contains("secure"));

        assertTrue(wert.contains("samesite=lax"));
    }
}
package de.edameh.auth;


import de.edameh.auth.exception.ZuVieleAuthAnfragenException;
import de.edameh.auth.security.AuthRateLimiter;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;

import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.Callable;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicLong;

import static org.junit.jupiter.api.Assertions.*;

public class AuthRateLimiterTest {

    private final AtomicLong zeit = new AtomicLong();


    @Test
    void begrenztAnfragenProIp() {

        var limiter = limiter(2, 10, 100);

        limiter.pruefe("ip1", "a@example.com");
        limiter.pruefe("ip1", "b@example.com");

        assertThrows(
                ZuVieleAuthAnfragenException.class,
                () -> limiter.pruefe("ip1", "c@example.com")
        );

        assertDoesNotThrow(
                () -> limiter.pruefe("ip2", "c@example.com")
        );
    }

    @Test
    void begrenztKontoUnabhaengigVonIpUndSchreibweise() {

        var limiter = limiter(10, 2, 100);

        limiter.pruefe("ip1", "Test@example.com");
        limiter.pruefe("ip2", "test@example.com");

        assertThrows(
                ZuVieleAuthAnfragenException.class,
                () -> limiter.pruefe("ip3", "TEST@example.com")
        );

        assertDoesNotThrow(
                () -> limiter.pruefe("ip3", "anderes@example.com")
        );
    }

    @Test
    void begrenztGlobaleAnfragen() {

        var limiter = limiter(10, 10, 2);

        limiter.pruefe("ip1", "a@example.com");
        limiter.pruefe("ip2", "b@example.com");

        assertThrows(
                ZuVieleAuthAnfragenException.class,
                () -> limiter.pruefe("ip3", "c@example.com")
        );
    }

    @Test
    void entferntNurAbgelaufeneVersuche() {

        var limiter = limiter(2, 10, 100);

        // Erster Versuch bei Sekunde 0.
        limiter.pruefe("ip1", "a@example.com");

        // Zweiter Versuch bei Sekunde 30.
        zeit.set(Duration.ofSeconds(30).toNanos());

        limiter.pruefe("ip1", "b@example.com");

        // Beide Versuche befinden sich noch im Zeitfenster.
        zeit.set(Duration.ofSeconds(59).toNanos());

        assertThrows(
                ZuVieleAuthAnfragenException.class,
                () -> limiter.pruefe("ip1", "c@example.com")
        );

        // Nur der erste Versuch ist jetzt abgelaufen.
        zeit.set(Duration.ofSeconds(60).toNanos());

        assertDoesNotThrow(
                () -> limiter.pruefe("ip1", "c@example.com")
        );

        assertThrows(
                ZuVieleAuthAnfragenException.class,
                () -> limiter.pruefe("ip1", "d@example.com")
        );
    }

    @Test
    void deaktivierterLimiterErlaubtAlleAnfragen() {

        var limiter = new AuthRateLimiter(
                false,
                1,
                1,
                1,
                zeit::get
        );

        for (int i = 0; i < 20; i++) {

            assertDoesNotThrow(
                    () -> limiter.pruefe(
                            "ip1",
                            "test@example.com"
                    )
            );
        }
    }

    @Test
    void paralleleAnfragenUeberschreitenGrenzeNicht()
            throws Exception {

        var limiter = limiter(3, 10, 100);

        List<Callable<Boolean>> aufgaben =
                new ArrayList<>();

        for (int i = 0; i < 20; i++) {

            int nummer = i;

            aufgaben.add(() -> {

                try {

                    limiter.pruefe(
                            "gemeinsame-ip",
                            nummer + "@example.com"
                    );

                    return true;

                } catch (ZuVieleAuthAnfragenException exception) {

                    return false;
                }
            });
        }

        try (var executor =
                     Executors.newFixedThreadPool(8)) {

            var ergebnisse = executor.invokeAll(
                    aufgaben,
                    10,
                    TimeUnit.SECONDS
            );

            int zugelassen = 0;

            for (var ergebnis : ergebnisse) {

                if (ergebnis.get()) {
                    zugelassen++;
                }
            }

            assertEquals(3, zugelassen);
        }
    }


    private AuthRateLimiter limiter(
            int ipMax,
            int kontoMax,
            int globalMax
    ) {

        return new AuthRateLimiter(
                true,
                ipMax,
                kontoMax,
                globalMax,
                zeit::get
        );
    }

}

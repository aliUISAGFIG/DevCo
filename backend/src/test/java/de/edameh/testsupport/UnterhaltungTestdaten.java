package de.edameh.testsupport;

import org.springframework.jdbc.core.JdbcTemplate;

public final class UnterhaltungTestdaten {

    private UnterhaltungTestdaten() {
    }

    /**
     * Erstellt eine Unterhaltung gemeinsam mit ihrer ersten
     * Nachricht innerhalb der bestehenden Testtransaktion.
     */
    public static Long erstelleUnterhaltung(
            JdbcTemplate jdbcTemplate,
            Long anzeigeId,
            Long eigentuemerId,
            Long interessentId
    ) {

        Long unterhaltungId = jdbcTemplate.queryForObject("""
                INSERT INTO unterhaltungen (
                    anzeige_id,
                    eigentuemer_id,
                    interessent_id,
                    erstellt_am,
                    aktualisiert_am
                )
                VALUES (?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
                RETURNING id
                """,
                Long.class,
                anzeigeId,
                eigentuemerId,
                interessentId
        );

        jdbcTemplate.update("""
                INSERT INTO nachrichten (
                    unterhaltung_id,
                    absender_id,
                    inhalt,
                    gesendet_am,
                    gelesen
                )
                VALUES (?, ?, ?, CURRENT_TIMESTAMP, false)
                """,
                unterhaltungId,
                interessentId,
                "Erste Testnachricht."
        );

        return unterhaltungId;
    }
}

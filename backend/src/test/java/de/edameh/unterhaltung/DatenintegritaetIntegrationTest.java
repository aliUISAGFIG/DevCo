package de.edameh.unterhaltung;

import de.edameh.anzeige.domain.*;
import de.edameh.anzeige.repository.AnzeigeRepository;
import de.edameh.auth.AbstractPostgresIntegrationTest;
import de.edameh.benutzer.domain.Benutzer;
import de.edameh.benutzer.repository.BenutzerRepository;
import de.edameh.kategorie.repository.KategorieRepository;
import de.edameh.nachricht.domain.Nachricht;
import de.edameh.technologie.repository.TechnologieRepository;
import de.edameh.testsupport.UnterhaltungTestdaten;
import de.edameh.unterhaltung.domain.Unterhaltung;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.core.NestedExceptionUtils;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.transaction.annotation.Transactional;

import java.sql.SQLException;
import java.util.Set;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@Transactional
public class DatenintegritaetIntegrationTest
        extends AbstractPostgresIntegrationTest {


    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Autowired
    private BenutzerRepository benutzerRepository;

    @Autowired
    private AnzeigeRepository anzeigeRepository;

    @Autowired
    private KategorieRepository kategorieRepository;

    @Autowired
    private TechnologieRepository technologieRepository;

    private Benutzer eigentuemer;

    private Benutzer interessent;

    private Benutzer fremderBenutzer;

    private Anzeige anzeige;

    @BeforeEach
    void vorbereiten() {

        eigentuemer = neuerBenutzer("Max");

        interessent = neuerBenutzer("Leon");

        fremderBenutzer = neuerBenutzer("David");

        var kategorie = kategorieRepository
                .findAllByOrderByNameAsc()
                .getFirst();

        var technologie = technologieRepository
                .findAllByOrderByNameAsc()
                .getFirst();

        anzeige = anzeigeRepository.saveAndFlush(
                new Anzeige(
                        eigentuemer,
                        kategorie,
                        "Java Backend Projekt",
                        "Ich suche Unterstützung für mein Java-Projekt.",
                        Anzeigentyp.UNTERSTUETZUNG_GESUCHT,
                        Projektstand.IN_ENTWICKLUNG,
                        Set.of(Arbeitsweise.REMOTE),
                        Set.of(technologie)
                )
        );
    }

    @Test
    void gueltigeUnterhaltungKannGespeichertWerden() {

        Long unterhaltungId =
                UnterhaltungTestdaten.erstelleUnterhaltung(
                        jdbcTemplate,
                        anzeige.getId(),
                        eigentuemer.getId(),
                        interessent.getId()
                );

        assertNotNull(unterhaltungId);

        Long anzahl = jdbcTemplate.queryForObject("""
                        SELECT COUNT(*)
                        FROM nachrichten
                        WHERE unterhaltung_id = ?
                          AND absender_id = ?
                          AND gelesen = false
                        """,
                Long.class,
                unterhaltungId,
                interessent.getId()
        );

        assertEquals(1L, anzahl);
    }


    @Test
    void projektstandDarfNichtNullSein() {

        var exception = assertThrows(
                DataIntegrityViolationException.class,
                () -> jdbcTemplate.update("""
                                UPDATE anzeigen
                                SET projektstand = NULL
                                WHERE id = ?
                                """,
                        anzeige.getId()
                )
        );

        pruefeSqlState(exception, "23502");
    }

    @Test
    void fremderEigentuemerWirdAbgelehnt() {

        var exception = assertThrows(
                DataIntegrityViolationException.class,
                () -> jdbcTemplate.update("""
                                INSERT INTO unterhaltungen (
                                    anzeige_id,
                                    eigentuemer_id,
                                    interessent_id,
                                    erstellt_am,
                                    aktualisiert_am
                                )
                                VALUES (
                                    ?, ?, ?,
                                    CURRENT_TIMESTAMP,
                                    CURRENT_TIMESTAMP
                                )
                                """,
                        anzeige.getId(),
                        fremderBenutzer.getId(),
                        interessent.getId()
                )
        );

        pruefeSqlState(exception, "23503");
    }

    @Test
    void fremderAbsenderWirdDurchDomainAbgelehnt() {

        Unterhaltung unterhaltung =
                new Unterhaltung(
                        anzeige,
                        interessent
                );

        assertThrows(
                IllegalArgumentException.class,
                () -> new Nachricht(
                        unterhaltung,
                        fremderBenutzer,
                        "Unzulässige Nachricht."
                )
        );
    }


//------------------------------------------------------HilfsMethoden---------------------------------------------------

    private Benutzer neuerBenutzer(String anzeigename) {

        return benutzerRepository.saveAndFlush(
                new Benutzer(
                        "integrity-" + UUID.randomUUID() + "@example.com",
                        "TestHash",
                        anzeigename
                )
        );
    }

    private void pruefeSqlState(
            Throwable exception,
            String erwarteterSqlState
    ) {

        Throwable ursache =
                NestedExceptionUtils.getMostSpecificCause(exception);

        SQLException sqlException =
                assertInstanceOf(SQLException.class, ursache);

        assertEquals(
                erwarteterSqlState,
                sqlException.getSQLState()
        );
    }


}

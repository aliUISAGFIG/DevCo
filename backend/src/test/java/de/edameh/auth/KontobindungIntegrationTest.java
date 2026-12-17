package de.edameh.auth;

import de.edameh.auth.dto.RegistrierungRequest;
import de.edameh.auth.security.KontobindungsFilter;
import de.edameh.auth.service.RegistrierungService;
import jakarta.servlet.http.Cookie;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
public class KontobindungIntegrationTest
        extends AbstractPostgresIntegrationTest {

    @Autowired
    private MockMvc mvc;

    @Autowired
    private RegistrierungService registrierungService;

    private static final String HEADER =
            KontobindungsFilter.HEADER;

    private static final String PROFIL_JSON = """
            {
                "anzeigename": "Neuer Testname",
                "ueberMich": "Test der Kontobindung",
                "standort": null,
                "arbeitsweise": null,
                "githubLink": null,
                "linkedinLink": null,
                "technologieIds": []
            }
            """;

    @Test
    void veralteteProfilanfrageWirdAbgelehnt()
            throws Exception {

        var benutzerA = registrieren("Benutzer Alpha");
        var benutzerB = registrieren("Benutzer Beta");

        assertNotEquals(benutzerA.id(), benutzerB.id());

        Cookie csrf = holeCsrf(benutzerB.session());

        mvc.perform(
                        profilAnfrage(benutzerB, csrf)
                                .header(HEADER, benutzerA.id().toString())
                )
                .andExpect(status().isConflict())
                .andExpect(
                        jsonPath("$.code")
                                .value("SESSION_CHANGED")
                );

        pruefeAnzeigename(benutzerA, "Benutzer Alpha");
        pruefeAnzeigename(benutzerB, "Benutzer Beta");


        mvc.perform(
                        profilAnfrage(benutzerB, csrf)
                                .header(HEADER, benutzerB.id().toString())
                )
                .andExpect(status().isOk());

        pruefeAnzeigename(benutzerA, "Benutzer Alpha");
        pruefeAnzeigename(benutzerB, "Neuer Testname");
    }

    /**
     * Fehlende, mehrdeutige und ungültige Header
     * werden abgelehnt.
     */
    @Test
    void ungueltigeHeaderWerdenAbgelehnt()
            throws Exception {

        var konto = registrieren("Test Benutzer");

        Cookie csrf = holeCsrf(konto.session());

        mvc.perform(
                        profilAnfrage(konto, csrf)
                )
                .andExpect(status().isConflict())
                .andExpect(
                        jsonPath("$.code").value("SESSION_CHANGED")
                );

        for (String wert : List.of(
                "",
                "abc",
                "0",
                "+" + konto.id(),
                "0" + konto.id(),
                konto.id() + ",123"
        )) {

            mvc.perform(
                            profilAnfrage(konto, csrf)
                                    .header(HEADER, wert)
                    )
                    .andExpect(status().isConflict())
                    .andExpect(
                            jsonPath("$.code")
                                    .value("SESSION_CHANGED")
                    );
        }

        // Auch zwei identische Header sind unzulässig.
        mvc.perform(
                        profilAnfrage(konto, csrf)
                                .header(
                                        HEADER,
                                        konto.id().toString(),
                                        konto.id().toString()
                                )
                )
                .andExpect(status().isConflict())
                .andExpect(
                        jsonPath("$.code")
                                .value("SESSION_CHANGED")
                );

        pruefeAnzeigename(konto, "Test Benutzer");
    }

    @Test
    void bestehendeSicherheitsregelnBleibenErhalten()
            throws Exception {

        var konto = registrieren("Sicherheits Tester");

        // Authentifiziert, aber ohne CSRF-Token.
        mvc.perform(
                        put("/api/profile/ich")
                                .session(konto.session())
                                .header(
                                        HEADER,
                                        konto.id().toString()
                                )
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(PROFIL_JSON)
                )
                .andExpect(status().isForbidden());

        // Gast mit gültigem CSRF-Token.
        Cookie csrf = holeCsrf(null);

        mvc.perform(
                        put("/api/profile/ich")
                                .cookie(csrf)
                                .header(
                                        "X-XSRF-TOKEN",
                                        csrf.getValue()
                                )
                                .header(
                                        HEADER,
                                        konto.id().toString()
                                )
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(PROFIL_JSON)
                )
                .andExpect(status().isUnauthorized());

        // Leseanfragen benötigen keinen Konto-Header.
        pruefeAnzeigename(
                konto,
                "Sicherheits Tester"
        );
    }

    /**
     * Alle geschützten Schreibendpunkte müssen
     * eine falsche Kontobindung zurückweisen.
     */
    @Test
    void alleSchreibendpunkteSindGeschuetzt()
            throws Exception {

        var a = registrieren("Konto Alpha");
        var b = registrieren("Konto Beta");

        Cookie csrf = holeCsrf(b.session());

        var anfragen = List.of(

                post("/api/abmeldung"),

                put("/api/profile/ich"),

                post("/api/anzeigen"),

                put("/api/anzeigen/1"),

                delete("/api/anzeigen/1"),

                post("/api/anzeigen/1/schliessen"),

                post("/api/anzeigen/1/unterhaltungen"),

                post("/api/unterhaltungen/1/nachrichten"),

                patch("/api/unterhaltungen/1/gelesen")
        );

        for (var anfrage : anfragen) {

            mvc.perform(
                            anfrage
                                    .session(b.session())
                                    .cookie(csrf)
                                    .header(
                                            "X-XSRF-TOKEN",
                                            csrf.getValue()
                                    )
                                    .header(
                                            HEADER,
                                            a.id().toString()
                                    )
                    )
                    .andExpect(status().isConflict())
                    .andExpect(
                            jsonPath("$.code")
                                    .value("SESSION_CHANGED")
                    );
        }

        // Der abgelehnte Logout darf B nicht abmelden.
        mvc.perform(
                        get("/api/benutzer/ich")
                                .session(b.session())
                )
                .andExpect(status().isOk())
                .andExpect(
                        jsonPath("$.id").value(b.id())
                );
    }

    //---------------------------------------------------Hilfsmethoden------------------------------------------------------
    private MockHttpServletRequestBuilder profilAnfrage(
            Testkonto konto,
            Cookie csrf
    ) {

        return put("/api/profile/ich")
                .session(konto.session())
                .cookie(csrf)
                .header("X-XSRF-TOKEN", csrf.getValue())
                .contentType(MediaType.APPLICATION_JSON)
                .content(PROFIL_JSON);
    }

    private Cookie holeCsrf(MockHttpSession session)
            throws Exception {

        var anfrage = get("/api/csrf");

        if (session != null) {
            anfrage.session(session);
        }

        Cookie cookie = mvc.perform(anfrage)
                .andExpect(status().isOk())
                .andReturn()
                .getResponse()
                .getCookie("XSRF-TOKEN");

        assertNotNull(cookie);

        return cookie;
    }

    private Testkonto registrieren(String anzeigename)
            throws Exception {

        String email =
                "kontobindung-" + UUID.randomUUID()
                        + "@example.com";

        String passwort = "TestPasswort123";

        var benutzer = registrierungService.registrierung(
                new RegistrierungRequest(
                        email,
                        anzeigename,
                        passwort,
                        passwort
                )
        );

        Cookie csrf = holeCsrf(null);

        String json = """
                {
                    "eMail": "%s",
                    "passwort": "%s"
                }
                """.formatted(email, passwort);

        var result = mvc.perform(
                        post("/api/anmeldung")
                                .cookie(csrf)
                                .header(
                                        "X-XSRF-TOKEN",
                                        csrf.getValue()
                                )
                                .contentType(
                                        MediaType.APPLICATION_JSON
                                )
                                .content(json)
                )
                .andExpect(status().isOk())
                .andReturn();

        MockHttpSession session =
                (MockHttpSession) result.getRequest()
                        .getSession(false);

        assertNotNull(session);

        return new Testkonto(benutzer.id(), session);
    }

    private void pruefeAnzeigename(
            Testkonto konto,
            String erwartet
    ) throws Exception {

        mvc.perform(
                        get("/api/profile/ich")
                                .session(konto.session())
                )
                .andExpect(status().isOk())
                .andExpect(
                        jsonPath("$.anzeigename").value(erwartet)
                );
    }

    private record Testkonto(
            Long id,
            MockHttpSession session
    ) {
    }


}

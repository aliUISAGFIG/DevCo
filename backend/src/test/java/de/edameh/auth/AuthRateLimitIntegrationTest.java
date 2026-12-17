package de.edameh.auth;

import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import de.edameh.benutzer.repository.BenutzerRepository;
import jakarta.servlet.http.Cookie;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;

import java.util.Locale;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(properties = {
        "edameh.security.rate-limit.enabled=true",
        "edameh.security.rate-limit.ip-max=2",
        "edameh.security.rate-limit.account-max=2",
        "edameh.security.rate-limit.global-max=100",
        "edameh.security.cors.allowed-origins=http://localhost:5173"
})
@AutoConfigureMockMvc
public class AuthRateLimitIntegrationTest
        extends AbstractPostgresIntegrationTest {

    @Autowired
    private MockMvc mvc;

    @Autowired
    private BenutzerRepository benutzerRepository;


    @Test
    void ipLimitGiltFuerBeideEndpoints() throws Exception {

        String ip = "198.51.100.10";

        anmelden(ip, neueEmail())
                .andExpect(status().isUnauthorized());

        anmelden(ip, neueEmail())
                .andExpect(status().isUnauthorized());

        String email = neueEmail();

        String json = """
                {
                    "eMail": "%s",
                    "anzeigename": "RateLimitTester",
                    "passwort": "TestPasswort123",
                    "passwortBestaetigung": "TestPasswort123"
                }
                """.formatted(email);

        senden("/api/registrierung", ip, json)

                .andExpect(status().isTooManyRequests())

                .andExpect(header().string(
                        HttpHeaders.RETRY_AFTER, "60"
                ))
                .andExpect(header().string(
                        HttpHeaders.ACCESS_CONTROL_EXPOSE_HEADERS,
                        "Retry-After"
                ))
                .andExpect(jsonPath("$.code")
                        .value("RATE_LIMIT_EXCEEDED"))

                .andExpect(jsonPath("$.fieldErrors").isEmpty());

        assertFalse(
                benutzerRepository.existsByeMailIgnoreCase(email)
        );


        anmelden(ip, neueEmail())
                .andExpect(status().isTooManyRequests());
    }


    /**
     * Das Konto-Limit gilt unabhängig von der Client-IP.
     */
    @Test
    void kontoLimitGiltBeiUnterschiedlichenIps()
            throws Exception {

        String email = neueEmail();

        anmelden("198.51.100.20", email)
                .andExpect(status().isUnauthorized());

        anmelden(
                "198.51.100.21",
                email.toUpperCase(Locale.ROOT)
        )
                .andExpect(status().isUnauthorized());

        anmelden("198.51.100.22", email)

                .andExpect(status().isTooManyRequests())

                .andExpect(jsonPath("$.code")
                        .value("RATE_LIMIT_EXCEEDED"));
    }


    /*
در این تست می‌خوایم مطمئن بشیم که تنظیمات CORS به Frontend
 اجازه ارسال Header جدید X-Edameh-Benutzer رو می‌ده.

    */

    @Test
    void kontobindungsHeaderIstBeiCorsErlaubt()
            throws Exception {

        mvc.perform(
                        options("/api/profile/ich")

                                .header(
                                        HttpHeaders.ORIGIN,
                                        "http://localhost:5173"
                                )

                                .header(
                                        HttpHeaders.ACCESS_CONTROL_REQUEST_METHOD,
                                        "PUT"
                                )

                                .header(
                                        HttpHeaders.ACCESS_CONTROL_REQUEST_HEADERS,
                                        "Content-Type,X-XSRF-TOKEN,X-Edameh-Benutzer"
                                )
                )
                .andExpect(status().isOk())

                .andExpect(
                        header().string(
                                HttpHeaders.ACCESS_CONTROL_ALLOW_HEADERS,
                                org.hamcrest.Matchers.containsString(
                                        "X-Edameh-Benutzer"
                                )
                        )
                );
    }


    //CSRF fehler verbrauchen keine Auth-lim
    @Test
    void csrfFehlerVerbrauchtKeinLimit()
            throws Exception {

        String ip = "198.51.100.30";

        for (int i = 0; i < 2; i++) {

            mvc.perform(
                            post("/api/anmeldung")

                                    .with(request -> {
                                        request.setRemoteAddr(ip);
                                        return request;
                                    })

                                    .contentType(MediaType.APPLICATION_JSON)
                                    .content(anmeldungJson(neueEmail()))
                    )
                    .andExpect(status().isForbidden());
        }

        anmelden(ip, neueEmail())
                .andExpect(status().isUnauthorized());

        anmelden(ip, neueEmail())
                .andExpect(status().isUnauthorized());

        anmelden(ip, neueEmail())
                .andExpect(status().isTooManyRequests());
    }

    @Test
    void fremderOriginWirdAbgelehnt()
            throws Exception {

        mvc.perform(
                  options("/api/anmeldung")

                           .header(
                                  HttpHeaders.ORIGIN,
                                  "https://fremde-seite.example"
                           )

                           .header(
                                 HttpHeaders.ACCESS_CONTROL_REQUEST_METHOD,
                                 "POST"
                           )
                )
                .andExpect(status().isForbidden())

                .andExpect(header().doesNotExist(
                        HttpHeaders.ACCESS_CONTROL_ALLOW_ORIGIN
                ));
    }

    @Test
    void erlaubterOriginErhaeltCorsFreigabe()
            throws Exception {

        mvc.perform(
                        options("/api/anmeldung")

                                .header(
                                        HttpHeaders.ORIGIN,
                                        "http://localhost:5173"
                                )

                                .header(
                                        HttpHeaders.ACCESS_CONTROL_REQUEST_METHOD,
                                        "POST"
                                )

                                .header(
                                        HttpHeaders.ACCESS_CONTROL_REQUEST_HEADERS,
                                        "Content-Type,X-XSRF-TOKEN"
                                )
                )
                .andExpect(status().isOk())

                .andExpect(header().string(
                        HttpHeaders.ACCESS_CONTROL_ALLOW_ORIGIN,
                        "http://localhost:5173"
                ))

                .andExpect(header().string(
                        HttpHeaders.ACCESS_CONTROL_ALLOW_CREDENTIALS,
                        "true"
                ));
    }


//------------------------------------------------HilfsMethoden---------------------------------------------------------

    private String neueEmail() {

        return "rate-limit-"
                + UUID.randomUUID()
                + "@example.com";
    }


    private String anmeldungJson(String email) {

        return """
                {
                    "eMail": "%s",
                    "passwort": "TestPasswort123"
                }
                """.formatted(email);
    }

    private ResultActions anmelden(
            String ip,
            String email
    ) throws Exception {

        return senden(
                "/api/anmeldung",
                ip,
                anmeldungJson(email)
        );
    }

    private ResultActions senden(
            String endpoint,
            String ip,
            String json
    ) throws Exception {

        Cookie csrf = mvc.perform(get("/api/csrf"))
                .andExpect(status().isOk())
                .andReturn()
                .getResponse()
                .getCookie("XSRF-TOKEN");

        assertNotNull(csrf);

        return mvc.perform(
                post(endpoint)

                        .with(request -> {
                            request.setRemoteAddr(ip);
                            return request;
                        })

                        .header(
                                "X-Forwarded-For",
                                "203.0.113.99"
                        )

                        .cookie(csrf)

                        .header(
                                "X-XSRF-TOKEN",
                                csrf.getValue()
                        )
                        .header(
                                HttpHeaders.ORIGIN,
                                "http://localhost:5173"
                        )

                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json)
        );
    }


}

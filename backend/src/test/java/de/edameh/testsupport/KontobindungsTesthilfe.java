
    package de.edameh.testsupport;

import de.edameh.auth.security.AngemeldeterBenutzer;
import de.edameh.auth.security.KontobindungsFilter;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.test.web.servlet.request
            .SecurityMockMvcRequestPostProcessors;
import org.springframework.security.web.context
            .HttpSessionSecurityContextRepository;
import org.springframework.test.web.servlet.request.RequestPostProcessor;


    public final class KontobindungsTesthilfe {

        private KontobindungsTesthilfe() {
        }

        /**
         * Ergänzt die normale MockMvc-Authentifizierung
         * um den erwarteten Konto-Header.
         */
        public static RequestPostProcessor authentication(
                Authentication anmeldung
        ) {

            return request -> {

                MockHttpServletRequest authentifiziert =
                        SecurityMockMvcRequestPostProcessors
                                .authentication(anmeldung)
                                .postProcessRequest(request);

                if (
                        anmeldung.getPrincipal()
                                instanceof AngemeldeterBenutzer benutzer
                ) {
                    headerErgaenzen(
                            authentifiziert,
                            benutzer.id()
                    );
                }

                return authentifiziert;
            };
        }

        /**
         * Ergänzt den Header bei einer echten Testsitzung.
         */
        public static RequestPostProcessor sitzungsHeader(
                MockHttpSession session
        ) {

            return request -> {

                headerErgaenzen(
                        request,
                        benutzerId(session)
                );

                return request;
            };
        }

        /**
         * Liest die authentifizierte Benutzer-ID
         * aus einer bestehenden Testsitzung.
         */
        public static Long benutzerId(
                MockHttpSession session
        ) {

            SecurityContext context =
                    (SecurityContext) session.getAttribute(
                            HttpSessionSecurityContextRepository
                                    .SPRING_SECURITY_CONTEXT_KEY
                    );


            AngemeldeterBenutzer benutzer =
                    (AngemeldeterBenutzer) context
                            .getAuthentication()
                            .getPrincipal();

            return benutzer.id();
        }

        private static void headerErgaenzen(
                MockHttpServletRequest request,
                Long benutzerId
        ) {

            if (
                    !request.getMethod().equals("GET")
                            && !request.getMethod().equals("HEAD")
                            && !request.getMethod().equals("OPTIONS")
            ) {

                request.addHeader(
                        KontobindungsFilter.HEADER,
                        benutzerId.toString()
                );
            }
        }
    }





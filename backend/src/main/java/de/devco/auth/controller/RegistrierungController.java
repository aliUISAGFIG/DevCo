package de.devco.auth.controller;


import de.devco.auth.dto.RegistrierungRequest;
import de.devco.auth.security.AuthRateLimiter;
import de.devco.auth.service.RegistrierungService;
import de.devco.auth.service.SessionAnmeldungService;
import de.devco.benutzer.dto.BenutzerResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.context.support.HttpRequestHandlerServlet;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor

public class RegistrierungController {

    private final RegistrierungService registrierungService;
    private final SessionAnmeldungService sessionAnmeldungService;
    private final AuthRateLimiter authRateLimiter;

    @ResponseStatus(HttpStatus.CREATED)
    @PostMapping("/registrierung")
    public BenutzerResponse registrierung(@RequestBody @Valid RegistrierungRequest request,
                                          HttpServletRequest httpRequest,
                                          HttpServletResponse httpResponse)
    {

        authRateLimiter.pruefe(httpRequest.getRemoteAddr() , request.eMail());

        BenutzerResponse benutzer =
                registrierungService.registrierung(request);

        sessionAnmeldungService.anmelden(benutzer.id(), httpRequest, httpResponse); //Authentication داخل Session ذخیره می‌شود

        return benutzer;
    }


}

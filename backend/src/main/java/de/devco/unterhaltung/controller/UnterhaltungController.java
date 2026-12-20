package de.devco.unterhaltung.controller;

import de.devco.auth.security.AngemeldeterBenutzer;
import de.devco.nachricht.dto.NachrichtEingabeRequest;
import de.devco.unterhaltung.dto.UngeleseneNachrichtenResponse;
import de.devco.unterhaltung.dto.UnterhaltungStartResponse;
import de.devco.unterhaltung.dto.UnterhaltungVorschauResponse;
import de.devco.unterhaltung.service.UnterhaltungService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class UnterhaltungController {

    private final UnterhaltungService unterhaltungService;

    @PostMapping("/anzeigen/{anzeigeId:[0-9]+}/unterhaltungen")
    public ResponseEntity<UnterhaltungStartResponse> unterhaltungStarten(
            @PathVariable("anzeigeId") Long anzeigeId,
            @AuthenticationPrincipal AngemeldeterBenutzer benutzer,
            @Valid @RequestBody NachrichtEingabeRequest request
    ) {

        if (benutzer == null) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Anmeldung erforderlich."
            );
        }

        var ergebnis = unterhaltungService.unterhaltungStarten(
                anzeigeId,
                benutzer.id(),
                request
        );

        HttpStatus status = ergebnis.neuErstellt()
                ? HttpStatus.CREATED
                : HttpStatus.OK;

        return ResponseEntity
                .status(status)
                .body(ergebnis.response());
    }

    @GetMapping("/unterhaltungen")
    public List<UnterhaltungVorschauResponse> eigeneUnterhaltungen(@AuthenticationPrincipal AngemeldeterBenutzer benutzerId) {

        if (benutzerId == null) {
            throw new ResponseStatusException(

                    HttpStatus.UNAUTHORIZED,
                    "Anmeldung erforderlich"
            );

        }
        return unterhaltungService.eigeneUnterhaltungen(benutzerId.id());

    }

    /**
     * Gibt den Ungelesen-Status des angemeldeten Benutzers zurück.
     */
    @GetMapping("/unterhaltungen/ungelesen")
    public UngeleseneNachrichtenResponse ungeleseneNachrichten(
            @AuthenticationPrincipal AngemeldeterBenutzer benutzer
    ) {

        if (benutzer == null) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Anmeldung erforderlich."
            );
        }

        return unterhaltungService
                .hatUngeleseneNachrichten(benutzer.id());
    }

    @GetMapping("/unterhaltungen/{id:[0-9]+}")
    @ResponseStatus(HttpStatus.OK)
    public void unterhaltungAnzeigen(
            @PathVariable("id") Long unterhaltungId,
            @AuthenticationPrincipal AngemeldeterBenutzer benutzerId
    ){

        unterhaltungService.unterhaltungAnzeigen(unterhaltungId , benutzerId.id());

    }


}

package de.devco.unterhaltung.service;

import de.devco.anzeige.domain.Anzeige;
import de.devco.anzeige.domain.Anzeigenstatus;
import de.devco.anzeige.repository.AnzeigeRepository;
import de.devco.benutzer.domain.Benutzer;
import de.devco.benutzer.repository.BenutzerRepository;
import de.devco.nachricht.domain.Nachricht;
import de.devco.nachricht.dto.NachrichtEingabeRequest;
import de.devco.nachricht.repository.NachrichtRepository;
import de.devco.unterhaltung.domain.Unterhaltung;
import de.devco.unterhaltung.dto.UngeleseneNachrichtenResponse;
import de.devco.unterhaltung.dto.UnterhaltungStartResponse;
import de.devco.unterhaltung.exception.AnzeigeNichtVerfuegbarException;
import de.devco.unterhaltung.repository.UnterhaltungRepository;
import lombok.RequiredArgsConstructor;
import de.devco.unterhaltung.dto.UnterhaltungVorschauResponse;
import de.devco.unterhaltung.repository.UnterhaltungUebersichtRepository;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class UnterhaltungService {

    private final UnterhaltungRepository unterhaltungRepository;
    private final AnzeigeRepository anzeigeRepository;
    private final BenutzerRepository benutzerRepository;
    private final UnterhaltungUebersichtRepository unterhaltungUebersichtRepository;
    private final NachrichtRepository nachrichtRepository;
    private final UnterhaltungZugriffService unterhaltungZugriffService;


    public record StartErgebnis(
            UnterhaltungStartResponse response,
            boolean neuErstellt
    ) {
    }


    @Transactional
    public StartErgebnis unterhaltungStarten(
            Long anzeigeId,
            Long benutzerId,
            NachrichtEingabeRequest request
    ) {

        if (benutzerId == null) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Anmeldung erforderlich."
            );
        }

        Benutzer interessent = benutzerRepository
                .findById(benutzerId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "Benutzer nicht mehr vorhanden."
                ));


        Anzeige anzeige = anzeigeRepository
                .findByIdForUpdate(anzeigeId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Anzeige nicht gefunden."
                ));

        if (anzeige.getGeloeschtAm() != null
                || anzeige.getStatus() != Anzeigenstatus.ACTIVE) {

            throw new AnzeigeNichtVerfuegbarException();
        }


        if (anzeige.getEigentuemer().getId().equals(benutzerId)) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Du kannst dich nicht selbst kontaktieren."
            );
        }


        var bestehendeUnterhaltung = unterhaltungRepository
                .findByAnzeige_IdAndInteressent_Id(
                        anzeigeId,
                        benutzerId
                );

        if (bestehendeUnterhaltung.isPresent()) {

            return alsStartErgebnis(
                    bestehendeUnterhaltung.get(),
                    false
            );
        }


        Unterhaltung unterhaltung = unterhaltungRepository
                .saveAndFlush(
                        new Unterhaltung(anzeige, interessent)
                );


        Nachricht ersteNachricht = nachrichtRepository.saveAndFlush(
                new Nachricht(unterhaltung, interessent, request.inhalt()));

        int aktualisierteZeilen =
                unterhaltungRepository.aktualisiereLetzteAktivitaet(
                        unterhaltung.getId(),
                        ersteNachricht.getGesendetAm()
                );

        if (aktualisierteZeilen != 1) {

            throw new IllegalStateException(
                    "Der Aktivitätszeitpunkt konnte nicht aktualisiert werden."
            );
        }

        return alsStartErgebnis(unterhaltung, true);
    }

    @Transactional(readOnly = true)
    public UngeleseneNachrichtenResponse hatUngeleseneNachrichten(Long benutzerId) {

        if (benutzerId == null ||
                !benutzerRepository.existsById(benutzerId)) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Anmeldung erforderlich."
            );
        }

        return unterhaltungUebersichtRepository
                .hatUngeleseneNachrichten(benutzerId);


    }

    @Transactional(readOnly = true)
    public List<UnterhaltungVorschauResponse> eigeneUnterhaltungen(Long benutzerId) {

        if (benutzerId == null || !benutzerRepository.existsById(benutzerId)) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Anmeldung erforderlich."
            );

        }

        return unterhaltungUebersichtRepository.findeEigeneUnterhaltungen(benutzerId);

    }

    //void , wei die methode will nur den zugriefrecht kontrollieren
    @Transactional(readOnly = true)
    public void unterhaltungAnzeigen(
            Long unterhaltungId,
            Long benutzerId
    ) {

        unterhaltungZugriffService.ladeUnterhaltungFuerTeilnehmer(
                unterhaltungId,
                benutzerId
        );
    }


    //--------------------------------------------------Hilfsmethoden-------------------------------------------------------
    private StartErgebnis alsStartErgebnis(
            Unterhaltung unterhaltung,
            boolean neuErstellt
    ) {

        var response = new UnterhaltungStartResponse(
                unterhaltung.getId(),
                unterhaltung.getAnzeige().getId()
        );

        return new StartErgebnis(response, neuErstellt);
    }
}
package de.devco.anzeige.dto;

import de.devco.anzeige.domain.Anzeigenstatus;
import de.devco.anzeige.domain.Anzeigentyp;
import de.devco.anzeige.domain.Arbeitsweise;
import de.devco.anzeige.domain.Projektstand;
import de.devco.kategorie.dto.KategorieResponse;
import de.devco.technologie.dto.TechnologieResponse;

import java.time.LocalDateTime;
import java.util.List;

public record MeineAnzeigeListenEintragResponse(

        Long id,
        String titel,
        String beschreibungKurz,
        Anzeigentyp anzeigentyp,
        KategorieResponse kategorie,
        List<TechnologieResponse> technologien,
        Projektstand projektstand,
        List<Arbeitsweise> arbeitsweisen,
        String standort,
        Anzeigenstatus status,
        LocalDateTime erstelltAm
) {
}

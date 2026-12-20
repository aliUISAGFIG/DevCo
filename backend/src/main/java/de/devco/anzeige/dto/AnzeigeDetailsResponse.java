package de.devco.anzeige.dto;

//Wenn User auf eine AAnzeige geht

import de.devco.anzeige.domain.Anzeigenstatus;
import de.devco.anzeige.domain.Anzeigentyp;
import de.devco.anzeige.domain.Arbeitsweise;
import de.devco.anzeige.domain.Projektstand;
import de.devco.kategorie.dto.KategorieResponse;
import de.devco.technologie.dto.TechnologieResponse;

import java.time.LocalDateTime;
import java.util.List;

public record AnzeigeDetailsResponse(

        Long id,
        EigentuemerResponse eigentuemer,
        KategorieResponse kategorie,
        String titel,
        String beschreibung,
        Anzeigentyp anzeigentyp,
        Projektstand projektstand,
        List<Arbeitsweise> arbeitsweisen,
        String standort,
        String projektlink,
        Anzeigenstatus status,
        List<TechnologieResponse> technologien,
        LocalDateTime erstelltAm,
        LocalDateTime aktualisiertAm

) {



    public record EigentuemerResponse(
            Long id,
            String anzeigename
    ) {

    }


}

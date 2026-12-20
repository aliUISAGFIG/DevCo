package de.devco.anzeige.dto;

import de.devco.anzeige.domain.Anzeigentyp;
import de.devco.anzeige.domain.Arbeitsweise;

import java.util.List;

public record AnzeigeFilter(
        String suchbegriff,
        Long kategorieId,
        List<Long> technologieIds,
        String standort,
        Arbeitsweise arbeitsweise,
        Anzeigentyp anzeigentyp

) {
}

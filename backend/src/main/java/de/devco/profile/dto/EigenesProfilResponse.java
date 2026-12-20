package de.devco.profile.dto;

import de.devco.anzeige.domain.Arbeitsweise;
import de.devco.technologie.dto.TechnologieResponse;

import java.time.LocalDate;
import java.util.List;

public record EigenesProfilResponse(
        Long benutzerId,
        String anzeigename,
        String ueberMich,
        String standort,
        Arbeitsweise arbeitsweise,
        String githubLink,
        String linkedinLink,
        List<TechnologieResponse> technologien,
        StatistikResponse statistik
) {

    public record StatistikResponse(
            long aktiveAnzeigen,
            long unterhaltungen,
            LocalDate mitgliedSeit

    ) {
    }


}

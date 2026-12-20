package de.devco.profile.dto;

import de.devco.anzeige.domain.Arbeitsweise;
import de.devco.technologie.dto.TechnologieResponse;

import java.util.List;

public record OeffentlichesProfilResponse(
        Long benutzerId,
        String anzeigename,
        String ueberMich,
        String standort,
        Arbeitsweise arbeitsweise,
        String githubLink,
        String linkedinLink,
        List<TechnologieResponse> technologien
) {
}

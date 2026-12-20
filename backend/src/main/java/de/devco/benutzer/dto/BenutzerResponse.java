package de.devco.benutzer.dto;

public record BenutzerResponse(
        Long id,
        String eMail,
        String anzeigename
) {
}

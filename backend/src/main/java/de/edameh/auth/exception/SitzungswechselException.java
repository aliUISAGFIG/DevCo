package de.edameh.auth.exception;

public class SitzungswechselException extends RuntimeException {
    public SitzungswechselException() {
        super("Das Benutzerkonto hat sich geändert. " +
                "Bitte lade die Seite neu.");
    }
}

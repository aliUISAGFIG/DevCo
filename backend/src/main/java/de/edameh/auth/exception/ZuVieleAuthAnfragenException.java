package de.edameh.auth.exception;

import lombok.Getter;

@Getter
public class ZuVieleAuthAnfragenException extends RuntimeException {

  private final long erneuertNachSekunden;


    public ZuVieleAuthAnfragenException(
            long erneuertNachSekunden
    ) {
        super(  "Zu viele Anfragen. "
                + "Bitte versuche es in einer Minute erneut.");

        this.erneuertNachSekunden = erneuertNachSekunden;
    }
}

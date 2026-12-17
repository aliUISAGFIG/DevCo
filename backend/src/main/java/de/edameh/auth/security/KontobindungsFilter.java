package de.edameh.auth.security;

import de.edameh.auth.exception.SitzungswechselException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;
import org.springframework.web.servlet.HandlerExceptionResolver;

import java.io.IOException;
import java.util.Collections;
import java.util.Set;
import java.io.IOException;

public class KontobindungsFilter extends OncePerRequestFilter {

    public static final String HEADER =
            "X-Edameh-Benutzer";

    private static final Set<String> LESE_METHODEN =
            Set.of("GET", "HEAD", "OPTIONS");

    private final HandlerExceptionResolver exceptionResolver;

    public KontobindungsFilter(
            HandlerExceptionResolver exceptionResolver
    ) {
        this.exceptionResolver = exceptionResolver;
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) throws ServletException {

        String pfad = request.getRequestURI()
                .substring(request.getContextPath().length());

        String methode = request.getMethod();

        if (!pfad.startsWith("/api/")) {
            return true;
        }

        if (LESE_METHODEN.contains(methode)) {
            return true;
        }

        return "POST".equals(methode)
                && (
                "/api/anmeldung".equals(pfad)
                        || "/api/registrierung".equals(pfad)
        );
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        // ۱. دریافت اطلاعات احراز هویت فعلی کاربر از Spring Security.
        var authentication = SecurityContextHolder
                .getContext()
                .getAuthentication();

        // ۲. بررسی اینکه کاربر احراز هویت شده و Principal از نوع مورد انتظار برنامه باشد.
        if (authentication == null
                || !authentication.isAuthenticated()
                || !(authentication.getPrincipal() instanceof AngemeldeterBenutzer(Long id))) {

            throw new AccessDeniedException(
                    "Ungültiger Benutzerkontext."
            );
        }

        // ۳. دریافت تمام مقادیر Header مربوط به شناسه حساب کاربری.
        var headerWerte = Collections.list(
                request.getHeaders(HEADER)
        );

        String erwarteteId =
                Long.toString(id);

        // ۴. اگر Header وجود نداشته باشد، چند مقدار داشته باشد یا شناسه آن با کاربر فعلی مطابقت نداشته باشد، درخواست رد می‌شود.
        if (headerWerte.size() != 1
                || !erwarteteId.equals(headerWerte.getFirst())) {

            exceptionResolver.resolveException(
                    request,
                    response,
                    null,
                    new SitzungswechselException()
            );

            return;
        }

        filterChain.doFilter(request, response);

    }
}

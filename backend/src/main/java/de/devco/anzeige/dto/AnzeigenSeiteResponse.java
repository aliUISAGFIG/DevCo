package de.devco.anzeige.dto;

import java.util.List;

public record AnzeigenSeiteResponse<T>(
        List<T> content,
        int page,
        int size,
        long totalElements,
        int totalPages
) {
}

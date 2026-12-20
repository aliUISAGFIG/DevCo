package de.devco.kategorie.controller;


import de.devco.kategorie.dto.KategorieResponse;
import de.devco.kategorie.service.KategorieService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/kategorien")
@RequiredArgsConstructor
public class KategorieController {

    private final KategorieService service;

@GetMapping
    public List<KategorieResponse> alleKategorien(){

       return service.alleKategorien();

    }
}

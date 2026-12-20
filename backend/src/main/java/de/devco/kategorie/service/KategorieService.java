package de.devco.kategorie.service;

import de.devco.kategorie.dto.KategorieResponse;
import de.devco.kategorie.repository.KategorieRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class KategorieService {

    private final KategorieRepository kategorieRepository;

    @Transactional(readOnly = true)
    public List<KategorieResponse> alleKategorien(){

    return kategorieRepository.findAllByOrderByNameAsc().stream().map(x -> new KategorieResponse(
             x.getId()
            ,x.getName()

    )).toList();

    }

}

package com.mall.mallbackend;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class FloorService {

    private final FloorRepository repo;

    public FloorService(FloorRepository repo) {
        this.repo = repo;
    }

    public List<FloorEntity> listAll() {
        return repo.findAll(Sort.by("id"));
    }

    public FloorEntity get(Integer id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Floor not found"));
    }

    public FloorEntity create(FloorEntity floor) {
        floor.setId(null); // the database assigns ids
        return repo.save(floor);
    }

    public FloorEntity update(Integer id, FloorEntity floor) {
        get(id); // 404 if missing
        floor.setId(id);
        return repo.save(floor);
    }

    public void delete(Integer id) {
        repo.delete(get(id));
    }
}

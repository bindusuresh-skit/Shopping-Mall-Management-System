package com.mall.mallbackend;

import java.util.List;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/floors")
public class FloorController {

    private final FloorService service;

    public FloorController(FloorService service) {
        this.service = service;
    }

    @GetMapping
    public List<FloorEntity> list() {
        return service.listAll();
    }

    @GetMapping("/{id}")
    public FloorEntity get(@PathVariable Integer id) {
        return service.get(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public FloorEntity add(@Valid @RequestBody FloorEntity floor) {
        return service.create(floor);
    }

    @PutMapping("/{id}")
    public FloorEntity update(@PathVariable Integer id, @Valid @RequestBody FloorEntity floor) {
        return service.update(id, floor);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Integer id) {
        service.delete(id);
    }
}

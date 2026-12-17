package com.mall.mallbackend;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class FloorService {

    @Autowired
    private FloorRepository repo;

    // View all floors
    public List<FloorEntity> listAll() {
        return repo.findAll();
    }

    // Save floor
    public void save(FloorEntity floor) {
        repo.save(floor);
    }

    // Get floor by ID
    public FloorEntity get(Integer id) {
        return repo.findById(id).get();
    }

    // Delete floor
    public void delete(Integer id) {
        repo.deleteById(id);
    }
}
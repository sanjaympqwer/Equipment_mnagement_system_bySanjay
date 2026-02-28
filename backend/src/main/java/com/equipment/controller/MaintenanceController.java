package com.equipment.controller;

import com.equipment.dto.MaintenanceRequest;
import com.equipment.dto.MaintenanceResponse;
import com.equipment.service.MaintenanceService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class MaintenanceController {

    private final MaintenanceService maintenanceService;

    public MaintenanceController(MaintenanceService maintenanceService) {
        this.maintenanceService = maintenanceService;
    }

    @PostMapping("/maintenance")
    @ResponseStatus(HttpStatus.CREATED)
    public MaintenanceResponse create(@Valid @RequestBody MaintenanceRequest request) {
        return maintenanceService.create(request);
    }

    @GetMapping("/equipment/{id}/maintenance")
    public List<MaintenanceResponse> getByEquipmentId(@PathVariable Long id) {
        return maintenanceService.findByEquipmentId(id);
    }
}

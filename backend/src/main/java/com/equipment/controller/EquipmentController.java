package com.equipment.controller;

import com.equipment.dto.EquipmentRequest;
import com.equipment.dto.EquipmentResponse;
import com.equipment.entity.EquipmentType;
import com.equipment.service.EquipmentService;
import com.equipment.service.EquipmentTypeService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/equipment")
@CrossOrigin(origins = "*")
public class EquipmentController {

    private final EquipmentService equipmentService;
    private final EquipmentTypeService equipmentTypeService;

    public EquipmentController(EquipmentService equipmentService,
                               EquipmentTypeService equipmentTypeService) {
        this.equipmentService = equipmentService;
        this.equipmentTypeService = equipmentTypeService;
    }

    @GetMapping
    public List<EquipmentResponse> getAll() {
        return equipmentService.findAll();
    }

    @GetMapping("/{id}")
    public EquipmentResponse getById(@PathVariable Long id) {
        return equipmentService.findById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public EquipmentResponse create(@Valid @RequestBody EquipmentRequest request) {
        return equipmentService.create(request);
    }

    @PutMapping("/{id}")
    public EquipmentResponse update(@PathVariable Long id, @Valid @RequestBody EquipmentRequest request) {
        return equipmentService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        equipmentService.delete(id);
    }

    @GetMapping("/types")
    public List<EquipmentType> getTypes() {
        return equipmentTypeService.findAll();
    }
}

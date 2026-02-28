package com.equipment.service;

import com.equipment.dto.MaintenanceRequest;
import com.equipment.dto.MaintenanceResponse;
import com.equipment.entity.Equipment;
import com.equipment.entity.Maintenance;
import com.equipment.exception.ResourceNotFoundException;
import com.equipment.repository.EquipmentRepository;
import com.equipment.repository.MaintenanceRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class MaintenanceService {

    private static final String ACTIVE = "Active";

    private final MaintenanceRepository maintenanceRepository;
    private final EquipmentRepository equipmentRepository;

    public MaintenanceService(MaintenanceRepository maintenanceRepository,
                              EquipmentRepository equipmentRepository) {
        this.maintenanceRepository = maintenanceRepository;
        this.equipmentRepository = equipmentRepository;
    }

    @Transactional
    public MaintenanceResponse create(MaintenanceRequest request) {
        Equipment equipment = equipmentRepository.findById(request.getEquipmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found: " + request.getEquipmentId()));
        Maintenance maintenance = new Maintenance();
        maintenance.setEquipment(equipment);
        maintenance.setMaintenanceDate(request.getMaintenanceDate());
        maintenance.setNotes(request.getNotes());
        maintenance.setPerformedBy(request.getPerformedBy());
        equipment.setStatus(ACTIVE);
        equipment.setLastCleanedDate(request.getMaintenanceDate());
        maintenance = maintenanceRepository.save(maintenance);
        equipmentRepository.save(equipment);
        return toResponse(maintenance);
    }

    public List<MaintenanceResponse> findByEquipmentId(Long equipmentId) {
        return maintenanceRepository.findByEquipmentIdOrderByMaintenanceDateDesc(equipmentId).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    private MaintenanceResponse toResponse(Maintenance m) {
        MaintenanceResponse r = new MaintenanceResponse();
        r.setId(m.getId());
        r.setEquipmentId(m.getEquipment().getId());
        r.setMaintenanceDate(m.getMaintenanceDate());
        r.setNotes(m.getNotes());
        r.setPerformedBy(m.getPerformedBy());
        return r;
    }
}

package com.equipment.service;

import com.equipment.dto.EquipmentRequest;
import com.equipment.dto.EquipmentResponse;
import com.equipment.entity.Equipment;
import com.equipment.entity.EquipmentType;
import com.equipment.exception.InvalidStatusException;
import com.equipment.exception.ResourceNotFoundException;
import com.equipment.repository.EquipmentRepository;
import com.equipment.repository.EquipmentTypeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class EquipmentService {

    private static final int MAX_DAYS_SINCE_CLEANED = 30;
    private static final String ACTIVE = "Active";

    private final EquipmentRepository equipmentRepository;
    private final EquipmentTypeRepository equipmentTypeRepository;

    public EquipmentService(EquipmentRepository equipmentRepository,
                            EquipmentTypeRepository equipmentTypeRepository) {
        this.equipmentRepository = equipmentRepository;
        this.equipmentTypeRepository = equipmentTypeRepository;
    }

    public List<EquipmentResponse> findAll() {
        return equipmentRepository.findAll().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public EquipmentResponse findById(Long id) {
        Equipment equipment = equipmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found: " + id));
        return toResponse(equipment);
    }

    @Transactional
    public EquipmentResponse create(EquipmentRequest request) {
        validateActiveStatus(request.getStatus(), request.getLastCleanedDate());
        Equipment equipment = new Equipment();
        mapRequestToEntity(request, equipment);
        equipment = equipmentRepository.save(equipment);
        return toResponse(equipment);
    }

    @Transactional
    public EquipmentResponse update(Long id, EquipmentRequest request) {
        validateActiveStatus(request.getStatus(), request.getLastCleanedDate());
        Equipment equipment = equipmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found: " + id));
        mapRequestToEntity(request, equipment);
        equipment = equipmentRepository.save(equipment);
        return toResponse(equipment);
    }

    @Transactional
    public void delete(Long id) {
        if (!equipmentRepository.existsById(id)) {
            throw new ResourceNotFoundException("Equipment not found: " + id);
        }
        equipmentRepository.deleteById(id);
    }

    private void validateActiveStatus(String status, LocalDate lastCleanedDate) {
        if (!ACTIVE.equals(status)) {
            return;
        }
        if (lastCleanedDate == null) {
            throw new InvalidStatusException("Equipment cannot be marked Active without a Last Cleaned Date.");
        }
        LocalDate cutoff = LocalDate.now().minusDays(MAX_DAYS_SINCE_CLEANED);
        if (lastCleanedDate.isBefore(cutoff)) {
            throw new InvalidStatusException(
                    "Equipment cannot be marked Active when Last Cleaned Date is older than 30 days. Please log maintenance or update Last Cleaned Date.");
        }
    }

    private void mapRequestToEntity(EquipmentRequest request, Equipment equipment) {
        EquipmentType type = equipmentTypeRepository.findById(request.getTypeId())
                .orElseThrow(() -> new ResourceNotFoundException("Equipment type not found: " + request.getTypeId()));
        equipment.setName(request.getName());
        equipment.setType(type);
        equipment.setStatus(request.getStatus());
        equipment.setLastCleanedDate(request.getLastCleanedDate());
    }

    private EquipmentResponse toResponse(Equipment e) {
        EquipmentResponse r = new EquipmentResponse();
        r.setId(e.getId());
        r.setName(e.getName());
        r.setTypeId(e.getType().getId());
        r.setTypeName(e.getType().getName());
        r.setStatus(e.getStatus());
        r.setLastCleanedDate(e.getLastCleanedDate());
        return r;
    }
}

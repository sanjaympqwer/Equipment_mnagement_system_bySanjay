package com.equipment.repository;

import com.equipment.entity.Maintenance;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MaintenanceRepository extends JpaRepository<Maintenance, Long> {

    List<Maintenance> findByEquipmentIdOrderByMaintenanceDateDesc(Long equipmentId);
}

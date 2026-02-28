# Compliance

- **No inline styles:** All styling uses Tailwind CSS and shadcn/ui component classes. No `style={{}}` is used in the frontend.
- **No raw HTML form elements:** All forms use shadcn/ui components only: `Input`, `Select`, `Button`, `Label`. No raw `<input>`, `<select>`, or `<button>` in application code (only inside the UI library components).
- **Add and Edit reuse the same form component:** The `EquipmentForm` component in `frontend/src/EquipmentForm.tsx` is used for both adding and editing equipment; it receives optional `initial` data for edit mode.
- **Equipment types are not hardcoded in the database schema:** Types are stored in the `equipment_type` table. Equipment references `type_id` (FK to `equipment_type`). Types can be added or changed via SQL or a future admin UI without code changes.
- **Business rules enforced in the backend:**
  - When a maintenance record is added: equipment status is set to Active and Last Cleaned Date is set to the maintenance date (see `MaintenanceService.create`).
  - Equipment cannot be set to Active if Last Cleaned Date is older than 30 days; the backend returns 400 with a clear error message (see `EquipmentService.validateActiveStatus` and `InvalidStatusException`).

const API_BASE = '/api'

export interface EquipmentType {
  id: number
  name: string
}

export interface Equipment {
  id: number
  name: string
  typeId: number
  typeName: string
  status: string
  lastCleanedDate: string | null
}

export interface EquipmentRequest {
  name: string
  typeId: number
  status: string
  lastCleanedDate: string | null
}

export interface Maintenance {
  id: number
  equipmentId: number
  maintenanceDate: string
  notes: string | null
  performedBy: string
}

export interface MaintenanceRequest {
  equipmentId: number
  maintenanceDate: string
  notes: string
  performedBy: string
}

export async function fetchEquipment(): Promise<Equipment[]> {
  const r = await fetch(`${API_BASE}/equipment`)
  if (!r.ok) throw new Error('Failed to fetch equipment')
  return r.json()
}

export async function fetchEquipmentTypes(): Promise<EquipmentType[]> {
  const r = await fetch(`${API_BASE}/equipment/types`)
  if (!r.ok) throw new Error('Failed to fetch types')
  return r.json()
}

export async function fetchMaintenance(equipmentId: number): Promise<Maintenance[]> {
  const r = await fetch(`${API_BASE}/equipment/${equipmentId}/maintenance`)
  if (!r.ok) throw new Error('Failed to fetch maintenance')
  return r.json()
}

export async function createEquipment(data: EquipmentRequest): Promise<Equipment> {
  const r = await fetch(`${API_BASE}/equipment`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  const body = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(body.error || Object.values(body)[0] as string || 'Failed to create')
  return body
}

export async function updateEquipment(id: number, data: EquipmentRequest): Promise<Equipment> {
  const r = await fetch(`${API_BASE}/equipment/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  const body = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(body.error || Object.values(body)[0] as string || 'Failed to update')
  return body
}

export async function deleteEquipment(id: number): Promise<void> {
  const r = await fetch(`${API_BASE}/equipment/${id}`, { method: 'DELETE' })
  if (!r.ok) throw new Error('Failed to delete')
}

export async function createMaintenance(data: MaintenanceRequest): Promise<Maintenance> {
  const r = await fetch(`${API_BASE}/maintenance`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!r.ok) throw new Error('Failed to create maintenance')
  return r.json()
}

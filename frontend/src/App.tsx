import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { EquipmentForm } from './EquipmentForm'
import { MaintenanceHistory } from './MaintenanceHistory'
import {
  fetchEquipment,
  fetchEquipmentTypes,
  deleteEquipment,
  createEquipment,
  updateEquipment,
  type Equipment,
  type EquipmentType,
  type EquipmentRequest,
} from '@/api'

const STATUS_OPTIONS = ['Active', 'Inactive', 'Under Maintenance']

function statusVariant(status: string) {
  if (status === 'Active') return 'success'
  if (status === 'Under Maintenance') return 'warning'
  if (status === 'Inactive') return 'muted'
  return 'secondary'
}

export function App() {
  const [equipment, setEquipment] = useState<Equipment[]>([])
  const [types, setTypes] = useState<EquipmentType[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [maintenanceEquipmentId, setMaintenanceEquipmentId] = useState<number | null>(null)

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      const [eq, t] = await Promise.all([fetchEquipment(), fetchEquipmentTypes()])
      setEquipment(eq)
      setTypes(t)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const handleSubmit = async (data: EquipmentRequest) => {
    setError(null)
    try {
      if (editingId != null) {
        await updateEquipment(editingId, data)
      } else {
        await createEquipment(data)
      }
      setFormOpen(false)
      setEditingId(null)
      await load()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Request failed')
    }
  }

  const handleEdit = (eq: Equipment) => {
    setEditingId(eq.id)
    setFormOpen(true)
  }

  const handleAdd = () => {
    setEditingId(null)
    setFormOpen(true)
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this equipment?')) return
    setError(null)
    try {
      await deleteEquipment(id)
      await load()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to delete')
    }
  }

  const handleMaintenanceDone = () => {
    setMaintenanceEquipmentId(null)
    load()
  }

  if (loading) return <div className="p-8 text-muted-foreground">Loading...</div>

  return (
    <div className="min-h-screen bg-muted/30 p-6">
      <div className="mx-auto max-w-6xl">
        <Card className="mb-6">
          <CardHeader className="flex-row items-center justify-between gap-4">
            <div className="min-w-0">
              <CardTitle className="truncate text-2xl">Equipment Management</CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">
                Track equipment, status, and maintenance history
              </p>
            </div>
            <Button onClick={handleAdd}>Add Equipment</Button>
          </CardHeader>
        </Card>
        {error && (
          <Card className="mb-4 border-destructive/50 bg-destructive/5">
            <CardContent className="p-4 text-sm text-destructive">{error}</CardContent>
          </Card>
        )}
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Cleaned</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {equipment.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="py-10 text-center text-muted-foreground">
                    No equipment yet. Click “Add Equipment” to create your first item.
                  </TableCell>
                </TableRow>
              ) : (
                equipment.map((eq) => (
                  <TableRow key={eq.id}>
                    <TableCell className="font-medium">{eq.name}</TableCell>
                    <TableCell>{eq.typeName}</TableCell>
                    <TableCell>
                      <Badge variant={statusVariant(eq.status)}>{eq.status}</Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {eq.lastCleanedDate ?? '—'}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="inline-flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setMaintenanceEquipmentId(eq.id)}
                        >
                          Maintenance
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleEdit(eq)}>
                          Edit
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDelete(eq.id)}
                        >
                          Delete
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Card>
        <Dialog open={formOpen} onOpenChange={(open) => { if (!open) { setFormOpen(false); setEditingId(null) } }}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingId != null ? 'Edit Equipment' : 'Add Equipment'}</DialogTitle>
            </DialogHeader>
            <EquipmentForm
              types={types}
              statusOptions={STATUS_OPTIONS}
              initial={editingId != null ? equipment.find((e) => e.id === editingId) ?? undefined : undefined}
              onSubmit={handleSubmit}
              onCancel={() => setFormOpen(false)}
            />
          </DialogContent>
        </Dialog>
        {maintenanceEquipmentId != null && (
          <MaintenanceHistory
            equipmentId={maintenanceEquipmentId}
            equipmentName={equipment.find((e) => e.id === maintenanceEquipmentId)?.name ?? ''}
            onClose={() => setMaintenanceEquipmentId(null)}
            onSaved={handleMaintenanceDone}
          />
        )}
      </div>
    </div>
  )
}

export default App

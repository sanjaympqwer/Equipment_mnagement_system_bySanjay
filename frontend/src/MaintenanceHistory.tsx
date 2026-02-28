import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { fetchMaintenance, createMaintenance, type Maintenance } from '@/api'

interface MaintenanceHistoryProps {
  equipmentId: number
  equipmentName: string
  onClose: () => void
  onSaved: () => void
}

export function MaintenanceHistory({
  equipmentId,
  equipmentName,
  onClose,
  onSaved,
}: MaintenanceHistoryProps) {
  const [list, setList] = useState<Maintenance[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [maintenanceDate, setMaintenanceDate] = useState('')
  const [notes, setNotes] = useState('')
  const [performedBy, setPerformedBy] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [validationError, setValidationError] = useState<string | null>(null)

  const load = async () => {
    setLoading(true)
    try {
      const data = await fetchMaintenance(equipmentId)
      setList(data)
    } catch {
      setError('Failed to load maintenance history')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [equipmentId])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setValidationError(null)
    setError(null)
    const trimmedBy = performedBy.trim()
    if (!maintenanceDate) {
      setValidationError('Maintenance date is required')
      return
    }
    if (!trimmedBy) {
      setValidationError('Performed by is required')
      return
    }
    try {
      await createMaintenance({
        equipmentId,
        maintenanceDate,
        notes: notes.trim() || '',
        performedBy: trimmedBy,
      })
      setShowForm(false)
      setMaintenanceDate('')
      setNotes('')
      setPerformedBy('')
      await load()
      onSaved()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to save')
    }
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between gap-3">
            <span className="truncate">Maintenance</span>
            <Badge variant="outline" className="max-w-[60%] truncate">
              {equipmentName}
            </Badge>
          </DialogTitle>
        </DialogHeader>
        {error && (
          <div className="rounded-md border border-destructive/50 bg-destructive/10 px-4 py-2 text-sm text-destructive">
            {error}
          </div>
        )}
        {!showForm ? (
          <>
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                Logging maintenance will set equipment status to Active.
              </p>
              <Button onClick={() => setShowForm(true)}>Log Maintenance</Button>
            </div>
            {loading ? (
              <p className="text-muted-foreground">Loading...</p>
            ) : list.length === 0 ? (
              <p className="text-muted-foreground">No maintenance records yet.</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Notes</TableHead>
                    <TableHead>Performed By</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {list.map((m) => (
                    <TableRow key={m.id}>
                      <TableCell>{m.maintenanceDate}</TableCell>
                      <TableCell>{m.notes ?? '—'}</TableCell>
                      <TableCell>{m.performedBy}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {validationError && (
              <p className="text-sm text-destructive">{validationError}</p>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="maint-date">Maintenance Date</Label>
                <Input
                  id="maint-date"
                  type="date"
                  value={maintenanceDate}
                  onChange={(e) => setMaintenanceDate(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="performed-by">Performed By</Label>
                <Input
                  id="performed-by"
                  value={performedBy}
                  onChange={(e) => setPerformedBy(e.target.value)}
                  placeholder="Name"
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="maint-notes">Notes</Label>
                <Input
                  id="maint-notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional notes"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                Cancel
              </Button>
              <Button type="submit">Save</Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}

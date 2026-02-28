import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { Equipment, EquipmentType, EquipmentRequest } from '@/api'

interface EquipmentFormProps {
  types: EquipmentType[]
  statusOptions: string[]
  initial?: Equipment
  onSubmit: (data: EquipmentRequest) => void
  onCancel: () => void
}

export function EquipmentForm({
  types,
  statusOptions,
  initial,
  onSubmit,
  onCancel,
}: EquipmentFormProps) {
  const [name, setName] = useState('')
  const [typeId, setTypeId] = useState<string>('')
  const [status, setStatus] = useState('')
  const [lastCleanedDate, setLastCleanedDate] = useState('')
  const [validationError, setValidationError] = useState<string | null>(null)

  useEffect(() => {
    if (initial) {
      setName(initial.name)
      setTypeId(String(initial.typeId))
      setStatus(initial.status)
      setLastCleanedDate(initial.lastCleanedDate ?? '')
    } else {
      setName('')
      setTypeId(types[0] ? String(types[0].id) : '')
      setStatus(statusOptions[0] ?? '')
      setLastCleanedDate('')
    }
  }, [initial, types, statusOptions])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setValidationError(null)
    const trimmedName = name.trim()
    if (!trimmedName) {
      setValidationError('Name is required')
      return
    }
    if (!typeId) {
      setValidationError('Type is required')
      return
    }
    if (!status) {
      setValidationError('Status is required')
      return
    }
    onSubmit({
      name: trimmedName,
      typeId: Number(typeId),
      status,
      lastCleanedDate: lastCleanedDate || null,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {validationError && (
        <p className="text-sm text-destructive">{validationError}</p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Equipment name"
          />
        </div>
        <div className="space-y-2">
          <Label>Type</Label>
          <Select value={typeId} onValueChange={setTypeId}>
            <SelectTrigger>
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              {types.map((t) => (
                <SelectItem key={t.id} value={String(t.id)}>
                  {t.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Status</Label>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger>
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="lastCleaned">Last Cleaned Date</Label>
          <Input
            id="lastCleaned"
            type="date"
            value={lastCleanedDate}
            onChange={(e) => setLastCleanedDate(e.target.value)}
          />
        </div>
      </div>
      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  )
}

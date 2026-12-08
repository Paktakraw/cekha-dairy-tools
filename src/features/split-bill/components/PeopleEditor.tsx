import { Plus, Users, X } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { IconButton, Input } from '../../../shared/components/ui'
import { MAX_PEOPLE, MIN_PEOPLE_TO_SPLIT, PERSON_NAME_MAX_LENGTH } from '../constants'
import type { Person } from '../types/splitBill'

interface PeopleEditorProps {
  people: Person[]
  canAdd: boolean
  onAdd: (name: string) => string | undefined
  onRemove: (person: Person) => void
}

export function PeopleEditor({ people, canAdd, onAdd, onRemove }: PeopleEditorProps) {
  const [name, setName] = useState('')
  const [error, setError] = useState<string | undefined>()

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const message = onAdd(name)
    setError(message)
    if (message === undefined) setName('')
  }

  return (
    <section className="rounded-lg border border-gray-200 bg-gray-50 p-4" aria-label="รายชื่อเพื่อน">
      <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-gray-900">
        <Users className="h-5 w-5 text-gray-700" aria-hidden="true" />
        เพื่อนที่ร่วมโต๊ะ
        <span className="text-xs font-normal text-gray-500">
          {people.length}/{MAX_PEOPLE}
        </span>
      </h2>
      <form onSubmit={handleSubmit} className="flex items-start gap-2">
        <div className="flex-1">
          <Input
            label="ชื่อ"
            placeholder="เช่น สมชาย"
            maxLength={PERSON_NAME_MAX_LENGTH}
            value={name}
            error={error}
            disabled={!canAdd}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <IconButton icon={Plus} label="เพิ่มชื่อเพื่อน" type="submit" disabled={!canAdd} className="mt-7 border border-gray-300 bg-white" />
      </form>
      {people.length === 0 ? (
        <p className="mt-3 text-sm text-gray-500">ยังไม่มีรายชื่อ เพิ่มอย่างน้อย {MIN_PEOPLE_TO_SPLIT} คนเพื่อเริ่มหาร</p>
      ) : (
        <ul className="mt-3 flex flex-wrap gap-2">
          {people.map((person) => (
            <li key={person.id} className="flex items-center gap-1 rounded-full border border-gray-300 bg-white py-0.5 pl-3 pr-1 text-sm text-gray-800">
              {person.name}
              <IconButton icon={X} size="sm" label={`ลบ ${person.name}`} tone="danger" onClick={() => onRemove(person)} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

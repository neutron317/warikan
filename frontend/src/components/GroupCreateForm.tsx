import { useState } from 'react'
import Button from './Button'

type Props = { onCreated: () => void }

export default function GroupCreateForm({ onCreated }: Props) {
  const [form, setForm] = useState({ name: '', totalAmount: '' })

  function handleSubmit(e: { preventDefault(): void }) {
    e.preventDefault()
    fetch('/api/groups', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ group: { name: form.name, total_amount: Number(form.totalAmount) } }),
    })
      .then(res => res.json())
      .then(() => {
        setForm({ name: '', totalAmount: '' })
        onCreated()
      })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-row flex-wrap gap-3 items-end">
      <div className="flex flex-col gap-0.5">
        <label className="text-xs text-gray-500">グループ名</label>
        <input
          type="text"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
          className="border border-gray-300 rounded px-3 py-0.5 w-36 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="flex flex-col gap-0.5">
        <label className="text-xs text-gray-500">支払い金額</label>
        <input
          type="number"
          value={form.totalAmount}
          onChange={e => setForm({ ...form, totalAmount: e.target.value })}
          min={0}
          className="border border-gray-300 rounded px-3 py-0.5 w-36 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <Button variant="primary">作成</Button>
    </form>
  )
}

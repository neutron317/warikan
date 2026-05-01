import { useState } from 'react'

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
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="グループ名"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
        required
      />
      <input
        type="number"
        placeholder="支払い金額"
        value={form.totalAmount}
        onChange={e => setForm({ ...form, totalAmount: e.target.value })}
        min={0}
      />
      <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded border border-blue-300 text-sm font-medium">作成</button>
    </form>
  )
}

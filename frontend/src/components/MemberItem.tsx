import { useState } from 'react'
import { Member } from '../pages/GroupDetail'

type Props = { member: Member; members: Member[]; groupId: string; onRefresh: () => void }

export default function MemberItem({ member, members, groupId, onRefresh }: Props) {
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ name: member.name, weight: String(member.weight), paid: String(member.paid) })
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(e: { preventDefault(): void }) {
    e.preventDefault()
    const memberPatch = fetch(`/api/groups/${groupId}/members/${member.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ member: { name: form.name, weight: Number(form.weight) } }),
    }).then(res => {
      if (!res.ok) return res.json().then(data => Promise.reject(data.errors))
    })
    const paymentPatch = member.payment_id
      ? fetch(`/api/groups/${groupId}/payments/${member.payment_id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ payment: { amount: Number(form.paid) } }),
        }).then(res => {
          if (!res.ok) return res.json().then(data => Promise.reject(data.errors))
        })
      : Promise.resolve()

    Promise.all([memberPatch, paymentPatch])
      .then(() => {
        setError(null)
        setEditing(false)
        onRefresh()
      })
      .catch((errors: unknown) => {
        setError(Array.isArray(errors) ? errors.join('、') : 'エラーが発生しました')
      })
  }

  function handleDelete() {
    fetch(`/api/groups/${groupId}/members/${member.id}`, { method: 'DELETE' })
      .then(res => {
        if (!res.ok) return res.json().then(data => Promise.reject(data.errors))
        onRefresh()
      })
      .catch((errors: unknown) => {
        setError(Array.isArray(errors) ? errors.join('、') : 'エラーが発生しました')
      })
  }

  return (
    <li>
      <div>
        <span>{member.name}</span>
        <span>傾斜: {member.weight}</span>
        <span>支払い: {member.paid}円</span>
        <span>負担額: {member.amount_due}円</span>
        <div>
          {member.settlements.map((s, i) => {
            const counterpartName = members.find(m => m.id === s.counterpart_id)?.name ?? ''
            return (
              <span key={i}>
                {s.direction === 'pay'
                  ? `→ ${counterpartName} に ${s.amount}円`
                  : `← ${counterpartName} から ${s.amount}円`}
              </span>
            )
          })}
        </div>
        <button onClick={() => setEditing(!editing)} className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded border border-gray-300 text-sm font-medium">編集</button>
        <button onClick={handleDelete} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded border border-red-300 text-sm font-medium">削除</button>
      </div>
      {error && <p>{error}</p>}

      {editing && (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="名前"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="傾斜"
            value={form.weight}
            onChange={e => setForm({ ...form, weight: e.target.value })}
            min={1}
          />
          <input
            type="number"
            placeholder="支払い金額"
            value={form.paid}
            onChange={e => setForm({ ...form, paid: e.target.value })}
            min={0}
          />
          <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded border border-blue-300 text-sm font-medium">保存</button>
          <button type="button" onClick={() => setEditing(false)} className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded border border-gray-300 text-sm font-medium">キャンセル</button>
        </form>
      )}
    </li>
  )
}

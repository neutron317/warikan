import { useState } from 'react'
import { Member } from '../pages/GroupDetail'
import Button from './Button'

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
      : fetch(`/api/groups/${groupId}/payments`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ payment: { member_id: member.id, amount: Number(form.paid) } }),
        }).then(res => {
          if (!res.ok) return res.json().then(data => Promise.reject(data.errors))
        })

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
    <li className="bg-white rounded-lg border border-gray-200 px-4 py-3">
      <div className="flex items-center justify-between">
        <span className="font-semibold">{member.name}</span>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => setEditing(!editing)}>編集</Button>
          <Button variant="danger" onClick={handleDelete}>削除</Button>
        </div>
      </div>
      <div className="text-sm text-gray-500 mt-1 flex gap-4">
        <span>傾斜: {member.weight}</span>
        <span>支払い: {member.paid}円</span>
        <span>負担額: {member.amount_due}円</span>
      </div>
      {member.settlements.length > 0 && (
        <div className="text-sm text-gray-500 mt-1 flex flex-col gap-0.5">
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
      )}
      {error && <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded px-3 py-2 mt-2">{error}</p>}

      {editing && (
        <form onSubmit={handleSubmit} className="flex flex-row flex-wrap gap-3 items-end mt-3">
          <div className="flex flex-col gap-0.5">
            <label className="text-xs text-gray-500">名前</label>
            <input
              type="text"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              required
              className="border border-gray-300 rounded px-3 py-0.5 w-36 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex flex-col gap-0.5">
            <label className="text-xs text-gray-500">傾斜</label>
            <input
              type="number"
              value={form.weight}
              onChange={e => setForm({ ...form, weight: e.target.value })}
              min={1}
              className="border border-gray-300 rounded px-3 py-0.5 w-36 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex flex-col gap-0.5">
            <label className="text-xs text-gray-500">支払い金額</label>
            <input
              type="number"
              value={form.paid}
              onChange={e => setForm({ ...form, paid: e.target.value })}
              min={0}
              className="border border-gray-300 rounded px-3 py-0.5 w-36 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <Button variant="primary">保存</Button>
          <Button variant="secondary" onClick={() => setEditing(false)}>キャンセル</Button>
        </form>
      )}
    </li>
  )
}

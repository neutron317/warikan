import { useState } from 'react'
import MemberItem from './MemberItem'
import { Member } from '../pages/GroupDetail'
import Button from './Button'

type Props = { members: Member[]; groupId: string; onRefresh: () => void }

export default function MemberList({ members, groupId, onRefresh }: Props) {
  const [adding, setAdding] = useState(false)
  const [form, setForm] = useState({ name: '', weight: '1', paid: '0' })
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(e: { preventDefault(): void }) {
    e.preventDefault()
    fetch(`/api/groups/${groupId}/members`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ member: { name: form.name, weight: Number(form.weight) } }),
    })
      .then(res => {
        if (!res.ok) return res.json().then(data => Promise.reject(data.errors))
        return res.json()
      })
      .then(member =>
        fetch(`/api/groups/${groupId}/payments`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ payment: { member_id: member.id, amount: Number(form.paid) } }),
        }).then(res => {
          if (!res.ok) return res.json().then(data => Promise.reject(data.errors))
        })
      )
      .then(() => {
        setError(null)
        setForm({ name: '', weight: '1', paid: '0' })
        setAdding(false)
        onRefresh()
      })
      .catch((errors: unknown) => {
        setError(Array.isArray(errors) ? errors.join('、') : 'エラーが発生しました')
      })
  }

  return (
    <section>
      <h2 className="text-xl font-semibold mb-4">メンバー（{members.length}人）</h2>

      <Button variant="secondary" onClick={() => setAdding(!adding)}>メンバーを追加</Button>
      {error && <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded px-3 py-2">{error}</p>}
      {adding && (
        <form onSubmit={handleSubmit} className="flex flex-row flex-wrap gap-3 items-end">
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
          <Button variant="primary">追加</Button>
          <Button variant="secondary" onClick={() => setAdding(false)}>キャンセル</Button>
        </form>
      )}

      <ul className="flex flex-col gap-3 mt-4">
        {members.map(member => (
          <MemberItem key={member.id} member={member} members={members} groupId={groupId} onRefresh={onRefresh} />
        ))}
      </ul>
    </section>
  )
}

import { useState } from 'react'
import MemberItem from './MemberItem'
import { Member } from '../pages/GroupDetail'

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

      <button onClick={() => setAdding(!adding)} className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded border border-gray-300 text-sm font-medium">メンバーを追加</button>
      {error && <p>{error}</p>}
      {adding && (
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
          <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded border border-blue-300 text-sm font-medium">追加</button>
          <button type="button" onClick={() => setAdding(false)} className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded border border-gray-300 text-sm font-medium">キャンセル</button>
        </form>
      )}

      <ul>
        {members.map(member => (
          <MemberItem key={member.id} member={member} members={members} groupId={groupId} onRefresh={onRefresh} />
        ))}
      </ul>
    </section>
  )
}

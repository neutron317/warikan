import { useState, SyntheticEvent } from 'react'
import MemberItem from './MemberItem'
import { Member } from '../pages/GroupDetail'

type Props = { members: Member[]; groupId: string; onRefresh: () => void }

export default function MemberList({ members, groupId, onRefresh }: Props) {
  const [adding, setAdding] = useState(false)
  const [form, setForm] = useState({ name: '', weight: '1', paid: '0' })
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(e: SyntheticEvent) {
    e.preventDefault()
    if (!form.name.trim()) {
      setError('名前を入力してください')
      return
    }
    setError(null)
    fetch(`/api/groups/${groupId}/members`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ member: { name: form.name, weight: Number(form.weight) } }),
    })
      .then(r => r.json())
      .then(member =>
        fetch(`/api/groups/${groupId}/payments`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ payment: { member_id: member.id, amount: Number(form.paid) } }),
        })
      )
      .then(() => {
        setForm({ name: '', weight: '1', paid: '0' })
        setAdding(false)
        onRefresh()
      })
  }

  return (
    <section>
      <h2>メンバー（{members.length}人）</h2>

      <button onClick={() => setAdding(!adding)}>メンバーを追加</button>
      {adding && (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="名前"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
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
          {error && <p>{error}</p>}
          <button type="submit">追加</button>
          <button type="button" onClick={() => setAdding(false)}>キャンセル</button>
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

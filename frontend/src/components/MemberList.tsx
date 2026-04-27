import { useState } from 'react'
import MemberItem from './MemberItem'
import { Member } from '../pages/GroupDetail'

export default function MemberList({ members }: { members: Member[] }) {
  const [adding, setAdding] = useState(false)
  const [form, setForm] = useState({ name: '', weight: '1', paid: '0' })

  return (
    <section>
      <h2>メンバー（{members.length}人）</h2>

      <button onClick={() => setAdding(!adding)}>メンバーを追加</button>
      {adding && (
        <form>
          <input type="text" placeholder="名前" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <input type="number" placeholder="傾斜" value={form.weight} onChange={e => setForm({ ...form, weight: e.target.value })} min={1} />
          <input type="number" placeholder="支払い金額" value={form.paid} onChange={e => setForm({ ...form, paid: e.target.value })} min={0} />
          <button type="submit">追加</button>
          <button type="button" onClick={() => setAdding(false)}>キャンセル</button>
        </form>
      )}

      <ul>
        {members.map(member => (
          <MemberItem key={member.id} member={member} members={members} />
        ))}
      </ul>
    </section>
  )
}

import { useState } from 'react'

type Group = { id: number; name: string; total_amount: number }

export default function GroupInfo({ group }: { group: Group }) {
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ name: group.name, amount: String(group.total_amount) })

  return (
    <section>
      <h1>{group.name}</h1>
      <p>合計金額: {group.total_amount}円</p>
      <button onClick={() => setEditing(!editing)}>編集</button>
      <button>グループを削除</button>

      {editing && (
        <form>
          <input type="text" placeholder="グループ名" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <input type="number" placeholder="支払い金額" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} min={0} />
          <button type="submit">保存</button>
          <button type="button" onClick={() => setEditing(false)}>キャンセル</button>
        </form>
      )}
    </section>
  )
}

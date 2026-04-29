import { useState, SyntheticEvent } from 'react'
import { useNavigate } from 'react-router-dom'

type Group = { id: number; name: string; total_amount: number }
type Props = { group: Group; groupId: string; onRefresh: () => void }

export default function GroupInfo({ group, groupId, onRefresh }: Props) {
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ name: group.name, amount: String(group.total_amount) })
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(e: SyntheticEvent) {
    e.preventDefault()
    if (!form.name.trim()) {
      setError('グループ名を入力してください')
      return
    }
    setError(null)
    fetch(`/api/groups/${groupId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ group: { name: form.name, total_amount: Number(form.amount) } }),
    }).then(() => {
      setEditing(false)
      onRefresh()
    })
  }

  function handleDelete() {
    if (!window.confirm('グループを削除しますか？')) return
    fetch(`/api/groups/${groupId}`, { method: 'DELETE' })
      .then(() => navigate('/'))
  }

  return (
    <section>
      <h1>{group.name}</h1>
      <p>合計金額: {group.total_amount}円</p>
      <button onClick={() => setEditing(!editing)}>編集</button>
      <button onClick={handleDelete}>グループを削除</button>

      {editing && (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="グループ名"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
          <input
            type="number"
            placeholder="支払い金額"
            value={form.amount}
            onChange={e => setForm({ ...form, amount: e.target.value })}
            min={0}
          />
          {error && <p>{error}</p>}
          <button type="submit">保存</button>
          <button type="button" onClick={() => setEditing(false)}>キャンセル</button>
        </form>
      )}
    </section>
  )
}

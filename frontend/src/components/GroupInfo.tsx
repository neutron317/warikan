import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from './Button'

type Group = { id: number; name: string; total_amount: number }
type Props = { group: Group; groupId: string; onRefresh: () => void }

export default function GroupInfo({ group, groupId, onRefresh }: Props) {
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ name: group.name, amount: String(group.total_amount) })
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(e: { preventDefault(): void }) {
    e.preventDefault()
    fetch(`/api/groups/${groupId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ group: { name: form.name, total_amount: Number(form.amount) } }),
    })
      .then(res => {
        if (!res.ok) return res.json().then(data => Promise.reject(data.errors))
        return res.json()
      })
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
    if (!window.confirm('グループを削除しますか？')) return
    fetch(`/api/groups/${groupId}`, { method: 'DELETE' })
      .then(res => {
        if (!res.ok) return res.json().then(data => Promise.reject(data.errors))
        navigate('/')
      })
      .catch((errors: unknown) => {
        setError(Array.isArray(errors) ? errors.join('、') : 'エラーが発生しました')
      })
  }

  return (
    <section>
      <h1 className="text-2xl font-bold">{group.name}</h1>
      <p>合計金額: {group.total_amount}円</p>
      <Button variant="secondary" onClick={() => setEditing(!editing)}>編集</Button>
      <Button variant="danger" onClick={handleDelete}>グループを削除</Button>

      {error && <p>{error}</p>}
      {editing && (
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
            value={form.amount}
            onChange={e => setForm({ ...form, amount: e.target.value })}
            min={0}
          />
          <Button variant="primary">保存</Button>
          <Button variant="secondary" onClick={() => setEditing(false)}>キャンセル</Button>
        </form>
      )}
    </section>
  )
}

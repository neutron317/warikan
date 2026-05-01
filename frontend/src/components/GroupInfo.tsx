import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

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
      <button onClick={() => setEditing(!editing)} className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded border border-gray-300 text-sm font-medium">編集</button>
      <button onClick={handleDelete} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded border border-red-300 text-sm font-medium">グループを削除</button>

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
          <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded border border-blue-300 text-sm font-medium">保存</button>
          <button type="button" onClick={() => setEditing(false)} className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded border border-gray-300 text-sm font-medium">キャンセル</button>
        </form>
      )}
    </section>
  )
}

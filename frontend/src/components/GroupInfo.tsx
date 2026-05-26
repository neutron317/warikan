import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from './Button'
import { Member } from '../pages/GroupDetail'

type Group = { id: number; name: string; total_amount: number }
type Loser = { member_id: number; amount: number }
type Props = { group: Group; groupId: string; onRefresh: () => void; remainder: number; losers: Loser[]; members: Member[] }

export default function GroupInfo({ group, groupId, onRefresh, remainder, losers, members }: Props) {
  const sumPaid = members.reduce((acc, m) => acc + m.paid, 0)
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
    <section className="bg-green-100 rounded-lg border-1 border-green-400 px-4 py-4 mb-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">{group.name}</h1>
          <p className="text-gray-500 mt-1">合計金額: {group.total_amount}円</p>
          {sumPaid === group.total_amount && remainder > 0 && (
            <p className="text-gray-500 mt-1">
              端数: {remainder}円（{losers.map(l => `${members.find(m => m.id === l.member_id)?.name ?? '不明'}`).join('、')} 負担）
            </p>
          )}
          {sumPaid > group.total_amount && (
            <p className="text-yellow-700 text-sm mt-1">
              支払い合計（{sumPaid}円）が合計金額（{group.total_amount}円）を超えています<br />（お釣りを忘れていませんか？）
            </p>
          )}
          {sumPaid < group.total_amount && (
            <p className="text-yellow-700 text-sm mt-1">
              支払い合計（{sumPaid}円）が合計金額（{group.total_amount}円）に達していません<br />（記入していない精算がありませんか？）
            </p>
          )}
        </div>
        <div className="flex gap-2 self-start">
          <Button variant="secondary" onClick={() => setEditing(!editing)}>編集</Button>
          <Button variant="danger" onClick={handleDelete}>グループを削除</Button>
        </div>
      </div>

      {error && <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded px-3 py-2 mt-3">{error}</p>}
      {editing && (
        <form onSubmit={handleSubmit} className="flex flex-wrap gap-3 items-end mt-3">
          <div className="flex flex-col gap-0.5">
            <label className="text-xs text-gray-500">グループ名</label>
            <input
              type="text"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              required
              className="border border-green-600 rounded px-3 py-0.5 w-36 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex flex-col gap-0.5">
            <label className="text-xs text-gray-500">支払い金額</label>
            <input
              type="number"
              value={form.amount}
              onChange={e => setForm({ ...form, amount: e.target.value })}
              min={0}
              className="border border-green-600 rounded px-3 py-0.5 w-36 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <Button variant="primary">保存</Button>
          <Button variant="secondary" onClick={() => setEditing(false)}>キャンセル</Button>
        </form>
      )}
    </section>
  )
}

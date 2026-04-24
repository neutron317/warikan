import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

type Group = {
  id: number
  name: string
  total_amount: number
}

export default function GroupList() {
  const [groups, setGroups] = useState<Group[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [name, setName] = useState('')
  const [totalAmount, setTotalAmount] = useState('')

  useEffect(() => {
    fetchGroups()
  }, [])

  function fetchGroups() {
    fetch('/api/groups')
      .then(res => res.json())
      .then((data: Group[]) => setGroups(data))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    fetch('/api/groups', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ group: { name, total_amount: Number(totalAmount) } }),
    })
      .then(res => res.json())
      .then(() => {
        setName('')
        setTotalAmount('')
        fetchGroups()
      })
  }

  return (
    <div>
      <h1>グループ一覧</h1>

      {/* 検索（機能未実装） */}
      <input
        type="text"
        placeholder="グループを検索"
        value={searchQuery}
        onChange={e => setSearchQuery(e.target.value)}
      />

      {/* グループ作成フォーム */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="グループ名"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="支払い金額"
          value={totalAmount}
          onChange={e => setTotalAmount(e.target.value)}
          min={0}
        />
        <button type="submit">作成</button>
      </form>

      {/* グループ一覧 */}
      <ul>
        {groups.map(g => (
          <li key={g.id}>
            <Link to={`/groups/${g.id}`}>{g.name}</Link>
            <span>メンバー: -人</span>
            <span>支払額: {g.total_amount}円</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

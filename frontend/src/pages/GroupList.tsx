import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

type Group = {
  id: number
  name: string
  total_amount: number
}

export default function GroupList() {
  const [groups, setGroups] = useState<Group[]>([])

  useEffect(() => {
    fetch('/api/groups')
      .then(res => res.json())
      .then((data: Group[]) => setGroups(data))
  }, [])

  return (
    <div>
      <h1>グループ一覧</h1>
      <ul>
        {groups.map(g => (
          <li key={g.id}>
            <Link to={`/groups/${g.id}`}>{g.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

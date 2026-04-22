import { useEffect, useState } from 'react'

type Group = {
  id: number
  name: string
  total_amount: number
}

function App() {
  const [groups, setGroups] = useState<Group[]>([])

  useEffect(() => {
    fetch('/api/groups')
      .then(res => res.json())
      .then((data: Group[]) => setGroups(data))
  }, [])

  return (
    <ul>
      {groups.map(g => <li key={g.id}>{g.name}</li>)}
    </ul>
  )
}

export default App

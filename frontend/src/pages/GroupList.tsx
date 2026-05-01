import { useEffect, useState } from 'react'
import GroupSearch from '../components/GroupSearch'
import GroupCreateForm from '../components/GroupCreateForm'
import GroupListItem from '../components/GroupListItem'

type Group = { id: number; name: string; total_amount: number; members_count: number }

export default function GroupList() {
  const [groups, setGroups] = useState<Group[]>([])
  const [query, setQuery] = useState('')

  useEffect(() => {
    fetchGroups()
  }, [query])

  function fetchGroups() {
    const url = query ? `/api/groups?q=${encodeURIComponent(query)}` : '/api/groups'
    fetch(url)
      .then(res => res.json())
      .then((data: Group[]) => setGroups(data))
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">グループ一覧</h1>
      <GroupSearch query={query} onQueryChange={setQuery} />
      <GroupCreateForm onCreated={fetchGroups} />
      <ul className="flex flex-col gap-3 mt-4">
        {groups.map(g => <GroupListItem key={g.id} group={g} />)}
      </ul>
    </div>
  )
}

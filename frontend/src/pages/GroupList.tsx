import { useEffect, useState } from 'react'
import GroupSearch from '../components/GroupSearch'
import GroupCreateForm from '../components/GroupCreateForm'
import GroupListItem from '../components/GroupListItem'

type Group = { id: number; name: string; total_amount: number; members_count: number }

export default function GroupList() {
  const [groups, setGroups] = useState<Group[]>([])

  useEffect(() => {
    fetchGroups()
  }, [])

  function fetchGroups() {
    fetch('/api/groups')
      .then(res => res.json())
      .then((data: Group[]) => setGroups(data))
  }

  return (
    <div>
      <h1>グループ一覧</h1>
      <GroupSearch />
      <GroupCreateForm onCreated={fetchGroups} />
      <ul>
        {groups.map(g => <GroupListItem key={g.id} group={g} />)}
      </ul>
    </div>
  )
}

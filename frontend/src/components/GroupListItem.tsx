import { Link } from 'react-router-dom'

type Group = { id: number; name: string; total_amount: number; members_count: number }

export default function GroupListItem({ group }: { group: Group }) {
  return (
    <li>
      <Link to={`/groups/${group.id}`}>{group.name}</Link>
      <span>メンバー: {group.members_count}人</span>
      <span>支払額: {group.total_amount}円</span>
    </li>
  )
}

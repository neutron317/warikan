import { Link } from 'react-router-dom'

type Group = { id: number; name: string; total_amount: number }

export default function GroupListItem({ group }: { group: Group }) {
  return (
    <li>
      <Link to={`/groups/${group.id}`}>{group.name}</Link>
      <span>メンバー: -人</span>
      <span>支払額: {group.total_amount}円</span>
    </li>
  )
}

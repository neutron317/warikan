import { Link } from 'react-router-dom'

type Group = { id: number; name: string; total_amount: number; members_count: number }

export default function GroupListItem({ group }: { group: Group }) {
  return (
    <li className="bg-white rounded-lg border border-gray-200 px-4 py-3">
      <Link to={`/groups/${group.id}`} className="font-semibold text-blue-600 hover:underline">
        {group.name}
      </Link>
      <div className="text-sm text-gray-500 mt-1">
        <span>メンバー: {group.members_count}人</span>
        <span className="mx-2">·</span>
        <span>支払額: {group.total_amount}円</span>
      </div>
    </li>
  )
}

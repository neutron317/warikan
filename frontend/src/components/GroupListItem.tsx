import { Link } from 'react-router-dom'

type Group = { id: number; name: string; total_amount: number; members_count: number }

export default function GroupListItem({ group }: { group: Group }) {
  return (
    <li>
      <Link
        to={`/groups/${group.id}`}
        className="block bg-green-100 rounded-lg border-1 border-green-400 px-4 py-3 hover:shadow-md transition-shadow"
      >
        <div className="font-semibold text-blue-600">{group.name}</div>
        <div className="text-sm text-gray-500 mt-1">
          <span>メンバー: {group.members_count}人</span>
          <span className="mx-2">·</span>
          <span>支払額: {group.total_amount}円</span>
        </div>
      </Link>
    </li>
  )
}

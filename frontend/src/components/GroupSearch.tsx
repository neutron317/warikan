type Props = { query: string; onQueryChange: (v: string) => void }

export default function GroupSearch({ query, onQueryChange }: Props) {
  return (
    <input
      type="text"
      placeholder="グループを検索"
      value={query}
      onChange={e => onQueryChange(e.target.value)}
      className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  )
}

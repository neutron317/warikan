type Props = { query: string; onQueryChange: (v: string) => void }

export default function GroupSearch({ query, onQueryChange }: Props) {
  return (
    <input
      type="text"
      placeholder="グループを検索"
      value={query}
      onChange={e => onQueryChange(e.target.value)}
    />
  )
}

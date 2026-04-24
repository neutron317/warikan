import { useState } from 'react'

export default function GroupSearch() {
  const [query, setQuery] = useState('')

  return (
    <input
      type="text"
      placeholder="グループを検索"
      value={query}
      onChange={e => setQuery(e.target.value)}
    />
  )
}

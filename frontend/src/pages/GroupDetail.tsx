import { useParams } from 'react-router-dom'

export default function GroupDetail() {
  const { id } = useParams()

  return (
    <div>
      <h1>グループ詳細（ID: {id}）</h1>
      <p>ここにメンバー・支払い・精算を表示します</p>
    </div>
  )
}

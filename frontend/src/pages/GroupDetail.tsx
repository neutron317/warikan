import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import GroupInfo from '../components/GroupInfo'
import MemberList from '../components/MemberList'

type Group = { id: number; name: string; total_amount: number }
type RawMember = { id: number; name: string; weight: number; amount_due: number }
type Payment = { id: number; amount: number; member_id: number }
export type SettlementEntry = { direction: 'pay' | 'receive'; counterpart_id: number; amount: number }
export type Member = RawMember & { paid: number; payment_id: number | null; settlements: SettlementEntry[] }
type SettlementResult = {
  settlements: { from_id: number; to_id: number; amount: number }[]
  remainder: number
  losers: { member_id: number; amount: number }[]
}

export default function GroupDetail() {
  const { id } = useParams()
  const [group, setGroup] = useState<Group | null>(null)
  const [members, setMembers] = useState<Member[]>([])
  const [remainder, setRemainder] = useState<number>(0)
  const [losers, setLosers] = useState<{ member_id: number; amount: number }[]>([])
  const [error, setError] = useState<string | null>(null)

  function fetchData() {
    Promise.all([
      fetch(`/api/groups/${id}`).then(r => r.json()),
      fetch(`/api/groups/${id}/members`).then(r => r.json()),
      fetch(`/api/groups/${id}/payments`).then(r => r.json()),
      fetch(`/api/groups/${id}/settlements`).then(r => r.json()),
    ]).then(([groupData, membersData, paymentsData, settlementData]: [Group, RawMember[], Payment[], SettlementResult]) => {
      setGroup(groupData)
      setRemainder(settlementData.remainder)
      setLosers(settlementData.losers)
      const merged: Member[] = membersData.map(member => {
        const payment = paymentsData.find(p => p.member_id === member.id) ?? null
        const paid = payment !== null ? payment.amount : 0
        const payment_id = payment !== null ? payment.id : null
        const settlements: SettlementEntry[] = [
          ...settlementData.settlements
            .filter(s => s.from_id === member.id)
            .map(s => ({ direction: 'pay' as const, counterpart_id: s.to_id, amount: s.amount })),
          ...settlementData.settlements
            .filter(s => s.to_id === member.id)
            .map(s => ({ direction: 'receive' as const, counterpart_id: s.from_id, amount: s.amount })),
        ]
        return { ...member, paid, payment_id, settlements }
      })
      setMembers(merged)
    }).catch(() => setError('データの読み込みに失敗しました'))
  }

  useEffect(() => {
    fetchData()
  }, [id])

  if (error) return <p className="text-red-600 text-sm">{error}</p>
  if (!group) return <p className="text-gray-500 text-sm">読み込み中...</p>

  return (
    <div>
      <Link to="/" className="inline-flex text-sm text-gray-500 hover:text-gray-700 mb-4">
        ← グループ一覧に戻る
      </Link>
      <GroupInfo group={group} groupId={id!} onRefresh={fetchData} remainder={remainder} losers={losers} members={members} />
      <MemberList members={members} groupId={id!} onRefresh={fetchData} />
    </div>
  )
}

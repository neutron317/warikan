import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import GroupInfo from '../components/GroupInfo'
import MemberList from '../components/MemberList'

type Group = { id: number; name: string; total_amount: number }
type RawMember = { id: number; name: string; weight: number; amount_due: number }
type Payment = { id: number; amount: number; member_id: number }
export type SettlementEntry = { direction: 'pay' | 'receive'; counterpart_id: number; counterpart_name: string; amount: number }
export type Member = RawMember & { paid: number; settlements: SettlementEntry[] }
type SettlementResult = {
  settlements: { from_id: number; to_id: number; amount: number }[]
  remainder: number
  losers: { name: string; amount: number }[]
}

export default function GroupDetail() {
  const { id } = useParams()
  const [group, setGroup] = useState<Group | null>(null)
  const [members, setMembers] = useState<Member[]>([])

  useEffect(() => {
    Promise.all([
      fetch(`/api/groups/${id}`).then(r => r.json()),
      fetch(`/api/groups/${id}/members`).then(r => r.json()),
      fetch(`/api/groups/${id}/payments`).then(r => r.json()),
      fetch(`/api/groups/${id}/settlements`).then(r => r.json()),
    ]).then(([groupData, membersData, paymentsData, settlementData]: [Group, RawMember[], Payment[], SettlementResult]) => {
      setGroup(groupData)
      const merged: Member[] = membersData.map(member => {
        const payment = paymentsData.find(p => p.member_id === member.id)
        const settlements: SettlementEntry[] = [
          ...settlementData.settlements
            .filter(s => s.from_id === member.id)
            .map(s => ({
              direction: 'pay' as const,
              counterpart_id: s.to_id,
              counterpart_name: membersData.find(m => m.id === s.to_id)?.name ?? '',
              amount: s.amount,
            })),
          ...settlementData.settlements
            .filter(s => s.to_id === member.id)
            .map(s => ({
              direction: 'receive' as const,
              counterpart_id: s.from_id,
              counterpart_name: membersData.find(m => m.id === s.from_id)?.name ?? '',
              amount: s.amount,
            })),
        ]
        return { ...member, paid: payment?.amount ?? 0, settlements }
      })
      setMembers(merged)
    })
  }, [id])

  if (!group) return <p>読み込み中...</p>

  return (
    <div>
      <Link to="/">グループ一覧に戻る</Link>
      <GroupInfo group={group} />
      <MemberList members={members} />
    </div>
  )
}

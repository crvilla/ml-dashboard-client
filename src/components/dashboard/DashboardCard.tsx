// src/components/DashboardCard.tsx
import { Card, CardContent, CardTitle } from '@/components/ui/card'

interface DashboardCardProps {
  title: string
  value: number | string
}

export default function DashboardCard({ title, value }: DashboardCardProps) {
  return (
    <Card className="border-orange-200 shadow-sm">
      <CardContent className="pt-6">
        <CardTitle className="text-sm text-orange-700">{title}</CardTitle>
        <p className="text-2xl font-bold text-orange-800 mt-2">{value}</p>
      </CardContent>
    </Card>
  )
}

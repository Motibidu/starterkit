import { Users, Activity, Star } from 'lucide-react'
import { useCurrentUser } from '@/hooks/useUser'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/ui/page-header'
import { DataCard } from '@/components/ui/data-card'
import { EmptyState } from '@/components/ui/empty-state'
import { CardSkeleton } from '@/components/ui/loading-spinner'
import { Button } from '@/components/ui/button'

export default function DashboardPage() {
  const { data: user, isLoading } = useCurrentUser()

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="h-14 w-48 rounded-lg bg-muted animate-pulse" />
        <CardSkeleton count={3} />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="대시보드"
        description="서비스 현황을 한눈에 확인하세요."
        actions={
          <Button size="lg" className="min-h-12 text-lg">
            새로 만들기
          </Button>
        }
      />

      {/* DataCard 사용 예시 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <DataCard
          title="전체 사용자"
          value="1,234"
          description="이번 달 기준"
          trend={{ value: 12, label: '지난달 대비' }}
          icon={<Users size={28} />}
        />
        <DataCard
          title="오늘 활동"
          value="56"
          description="오늘 접속한 사용자"
          icon={<Activity size={28} />}
        />
        <DataCard
          title="즐겨찾기"
          value="8"
          description="내가 저장한 항목"
          icon={<Star size={28} />}
        />
      </div>

      {/* 내 정보 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-semibold">내 정보</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-base text-muted-foreground">
            <p><span className="font-semibold text-foreground">아이디:</span> {user?.username}</p>
            <p><span className="font-semibold text-foreground">이메일:</span> {user?.email}</p>
            <p className="flex items-center gap-2">
              <span className="font-semibold text-foreground">권한:</span>
              <Badge variant="secondary" className="text-sm">{user?.role}</Badge>
            </p>
          </CardContent>
        </Card>

        {/* EmptyState 사용 예시 */}
        <Card>
          <CardContent className="p-0">
            <EmptyState
              icon={<Star size={36} />}
              title="저장된 항목이 없습니다"
              description="즐겨찾기를 추가하면 여기에 표시됩니다."
              action={{ label: '항목 추가하기', onClick: () => {} }}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

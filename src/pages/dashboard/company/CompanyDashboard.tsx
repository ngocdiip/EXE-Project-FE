import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import DashboardLayout from '@/layouts/DashboardLayout'
import {
  getMockJobsByCompany,
  mockApplications,
  mockCompanies,
} from '@/mocks/data'
import { useAuthStore } from '@/stores/authStore'
import { Briefcase, FolderKanban, Plus, Star, Users } from 'lucide-react'
import { Helmet } from 'react-helmet'
import { useNavigate } from 'react-router-dom'

const CompanyDashboard = () => {
  const { user } = useAuthStore()
  const navigate = useNavigate()

  // Mock company data
  const companyId = 'company-1'
  const company = mockCompanies.find((c) => c.id === companyId)
  const jobs = getMockJobsByCompany(companyId)
  const applicationsForCompany = mockApplications.filter((app) =>
    jobs.some((job) => job.id === app.jobId)
  )

  const stats = [
    {
      title: 'Việc làm đang tuyển',
      value: jobs.filter((j) => j.status === 'OPEN').length,
      icon: Briefcase,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Ứng viên mới',
      value: applicationsForCompany.filter((a) => a.status === 'PENDING')
        .length,
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Dự án đang chạy',
      value: 3,
      icon: FolderKanban,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      title: 'Đánh giá',
      value: company?.rating || 0,
      icon: Star,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
    },
  ]

  return (
    <>
      <Helmet>
        <title>Dashboard - Company | SkillBridge</title>
      </Helmet>

      <DashboardLayout>
        <div className="space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Chào {company?.name}! 🏢</h1>
              <p className="text-muted-foreground mt-2">
                Quản lý tuyển dụng và dự án của bạn
              </p>
            </div>
            <Button onClick={() => navigate('/dashboard/company/jobs/new')}>
              <Plus className="h-4 w-4 mr-2" />
              Đăng tin tuyển dụng
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <Card key={index} className="p-6">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                      <Icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {stat.title}
                      </p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>

          {/* Active Jobs */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Tin tuyển dụng đang chạy</h2>
              <a
                href="/dashboard/company/jobs"
                className="text-sm text-primary hover:underline"
              >
                Xem tất cả →
              </a>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {jobs.slice(0, 3).map((job) => (
                <Card key={job.id} className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg">{job.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {job.skills.join(', ')}
                      </p>
                      <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
                        <span>{job.location}</span>
                        <span>•</span>
                        <span>{job.type}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">
                        {
                          applicationsForCompany.filter(
                            (a) => a.jobId === job.id
                          ).length
                        }
                      </div>
                      <p className="text-sm text-muted-foreground">ứng viên</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Recent Candidates */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Ứng viên mới nhất</h2>
              <a
                href="/dashboard/company/candidates"
                className="text-sm text-primary hover:underline"
              >
                Xem tất cả →
              </a>
            </div>
            <Card className="p-6">
              <div className="space-y-4">
                {applicationsForCompany.slice(0, 5).map((app) => (
                  <div
                    key={app.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={app.student?.avatar}
                        alt={app.student?.fullName}
                        className="w-12 h-12 rounded-full"
                      />
                      <div>
                        <h4 className="font-semibold">
                          {app.student?.fullName}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          Ứng tuyển: {app.job?.title}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-primary">
                        {app.matchScore}%
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Match Score
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </DashboardLayout>
    </>
  )
}

export default CompanyDashboard

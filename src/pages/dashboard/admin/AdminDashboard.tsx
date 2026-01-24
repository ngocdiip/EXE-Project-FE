import { Card } from '@/components/ui/card'
import DashboardLayout from '@/layouts/DashboardLayout'
import {
  mockApplications,
  mockCompanies,
  mockJobs,
  mockProjects,
  mockUsers,
} from '@/mocks/data'
import {
  Activity,
  Briefcase,
  Building2,
  FolderKanban,
  TrendingUp,
  Users,
} from 'lucide-react'
import { Helmet } from 'react-helmet'

const AdminDashboard = () => {
  const stats = [
    {
      title: 'Tổng người dùng',
      value: mockUsers.length,
      change: '+12%',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Công ty',
      value: mockCompanies.length,
      change: '+5%',
      icon: Building2,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Việc làm',
      value: mockJobs.length,
      change: '+18%',
      icon: Briefcase,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      title: 'Dự án',
      value: mockProjects.length,
      change: '+8%',
      icon: FolderKanban,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
  ]

  const recentActivities = [
    { type: 'user', message: 'Người dùng mới đăng ký', time: '5 phút trước' },
    {
      type: 'job',
      message: 'FPT Software đăng tin tuyển dụng mới',
      time: '15 phút trước',
    },
    {
      type: 'application',
      message: 'Nguyễn Văn An ứng tuyển Frontend Developer',
      time: '30 phút trước',
    },
    {
      type: 'project',
      message: 'Dự án "Dashboard Admin" đã hoàn thành',
      time: '1 giờ trước',
    },
    {
      type: 'review',
      message: 'Đánh giá mới cho VNG Corporation',
      time: '2 giờ trước',
    },
  ]

  return (
    <>
      <Helmet>
        <title>Admin Dashboard | SkillBridge</title>
      </Helmet>

      <DashboardLayout>
        <div className="space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard 🛡️</h1>
            <p className="text-muted-foreground mt-2">
              Tổng quan về hoạt động của hệ thống
            </p>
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
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground">
                        {stat.title}
                      </p>
                      <div className="flex items-center gap-2">
                        <p className="text-2xl font-bold">{stat.value}</p>
                        <span className="text-sm text-green-600 flex items-center gap-1">
                          <TrendingUp className="h-3 w-3" />
                          {stat.change}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* User Growth Chart */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">
                Tăng trưởng người dùng
              </h3>
              <div className="h-64 flex items-center justify-center text-muted-foreground">
                [Chart placeholder - Tích hợp Recharts]
              </div>
            </Card>

            {/* Job Stats */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Thống kê việc làm</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm">Đang tuyển</span>
                  <span className="font-bold text-green-600">
                    {mockJobs.filter((j) => j.status === 'OPEN').length}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm">Đã đóng</span>
                  <span className="font-bold text-red-600">
                    {mockJobs.filter((j) => j.status === 'CLOSED').length}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm">Nháp</span>
                  <span className="font-bold text-yellow-600">
                    {mockJobs.filter((j) => j.status === 'DRAFT').length}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm">Tổng ứng tuyển</span>
                  <span className="font-bold text-primary">
                    {mockApplications.length}
                  </span>
                </div>
              </div>
            </Card>
          </div>

          {/* Recent Activities */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">Hoạt động gần đây</h3>
            </div>
            <div className="space-y-3">
              {recentActivities.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <div className="flex-1">
                    <p className="text-sm">{activity.message}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {activity.time}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <Users className="h-8 w-8 text-primary mb-3" />
              <h4 className="font-semibold mb-1">Quản lý người dùng</h4>
              <p className="text-sm text-muted-foreground">
                Xem và quản lý tất cả người dùng trong hệ thống
              </p>
            </Card>
            <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <Building2 className="h-8 w-8 text-primary mb-3" />
              <h4 className="font-semibold mb-1">Quản lý công ty</h4>
              <p className="text-sm text-muted-foreground">
                Duyệt và quản lý các doanh nghiệp
              </p>
            </Card>
            <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <Briefcase className="h-8 w-8 text-primary mb-3" />
              <h4 className="font-semibold mb-1">Quản lý việc làm</h4>
              <p className="text-sm text-muted-foreground">
                Kiểm duyệt tin tuyển dụng
              </p>
            </Card>
          </div>
        </div>
      </DashboardLayout>
    </>
  )
}

export default AdminDashboard

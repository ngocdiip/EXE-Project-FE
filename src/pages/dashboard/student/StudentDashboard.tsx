import JobCard from '@/components/cards/JobCard'
import ProjectCard from '@/components/cards/ProjectCard'
import { Card } from '@/components/ui/card'
import DashboardLayout from '@/layouts/DashboardLayout'
import {
  getMockApplicationsByStudent,
  getMockProjectsByStudent,
  mockJobs,
} from '@/mocks/data'
import { useAuthStore } from '@/stores/authStore'
import { Briefcase, FileText, FolderKanban, TrendingUp } from 'lucide-react'
import { Helmet } from 'react-helmet'

const StudentDashboard = () => {
  const { user } = useAuthStore()

  // Mock student data
  const studentId = 'student-1'
  const applications = getMockApplicationsByStudent(studentId)
  const projects = getMockProjectsByStudent(studentId)
  const recommendedJobs = mockJobs.slice(0, 3)

  const stats = [
    {
      title: 'Đơn ứng tuyển',
      value: applications.length,
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Dự án đang làm',
      value: projects.filter((p) => p.status === 'IN_PROGRESS').length,
      icon: FolderKanban,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Việc phù hợp',
      value: recommendedJobs.length,
      icon: Briefcase,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      title: 'Match Score TB',
      value: '82%',
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
  ]

  return (
    <>
      <Helmet>
        <title>Dashboard - Student | SkillBridge</title>
      </Helmet>

      <DashboardLayout>
        <div className="space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold">
              Xin chào, {user?.fullName}! 👋
            </h1>
            <p className="text-muted-foreground mt-2">
              Đây là tổng quan về hoạt động của bạn trên SkillBridge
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

          {/* Recommended Jobs */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Việc làm phù hợp với bạn</h2>
              <a
                href="/dashboard/student/matches"
                className="text-sm text-primary hover:underline"
              >
                Xem tất cả →
              </a>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {recommendedJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  matchScore={Math.floor(Math.random() * 20) + 75}
                  showMatchScore
                />
              ))}
            </div>
          </div>

          {/* Recent Projects */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Dự án hiện tại</h2>
              <a
                href="/dashboard/student/projects"
                className="text-sm text-primary hover:underline"
              >
                Xem tất cả →
              </a>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>

          {/* Recent Applications */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Đơn ứng tuyển gần đây</h2>
              <a
                href="/dashboard/student/applications"
                className="text-sm text-primary hover:underline"
              >
                Xem tất cả →
              </a>
            </div>
            <Card className="p-6">
              <div className="space-y-4">
                {applications.map((app) => (
                  <div
                    key={app.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex-1">
                      <h4 className="font-semibold">{app.job?.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {app.job?.company?.name}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-medium">
                          Match: {app.matchScore}%
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {app.status}
                        </p>
                      </div>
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

export default StudentDashboard

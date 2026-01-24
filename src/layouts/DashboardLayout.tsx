import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useToast } from '@/hooks/use-toast'
import { logout } from '@/lib/auth'
import { useAuthStore } from '@/stores/authStore'
import {
  BarChart3,
  Briefcase,
  Building2,
  FileText,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Settings,
  Shield,
  Star,
  UserCircle,
  Users,
} from 'lucide-react'
import { ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

interface DashboardLayoutProps {
  children: ReactNode
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()
  const { toast } = useToast()

  const handleLogout = async () => {
    await logout()
    toast({
      title: 'Đăng xuất thành công',
    })
    navigate('/login')
  }

  // Navigation items based on role
  const getNavigationItems = () => {
    if (!user) return []

    switch (user.role) {
      case 'ROLE_STUDENT':
        return [
          {
            path: '/dashboard/student',
            icon: LayoutDashboard,
            label: 'Tổng quan',
          },
          {
            path: '/dashboard/student/matches',
            icon: Briefcase,
            label: 'Việc phù hợp',
          },
          {
            path: '/dashboard/student/applications',
            icon: FileText,
            label: 'Đơn ứng tuyển',
          },
          {
            path: '/dashboard/student/projects',
            icon: FolderKanban,
            label: 'Dự án',
          },
          {
            path: '/dashboard/student/profile',
            icon: UserCircle,
            label: 'Hồ sơ',
          },
          { path: '/dashboard/student/reviews', icon: Star, label: 'Đánh giá' },
        ]

      case 'ROLE_COMPANY':
        return [
          {
            path: '/dashboard/company',
            icon: LayoutDashboard,
            label: 'Tổng quan',
          },
          {
            path: '/dashboard/company/jobs',
            icon: Briefcase,
            label: 'Việc làm',
          },
          {
            path: '/dashboard/company/candidates',
            icon: Users,
            label: 'Ứng viên',
          },
          {
            path: '/dashboard/company/projects',
            icon: FolderKanban,
            label: 'Dự án',
          },
          { path: '/dashboard/company/reviews', icon: Star, label: 'Đánh giá' },
          {
            path: '/dashboard/company/settings',
            icon: Settings,
            label: 'Cài đặt',
          },
        ]

      case 'ROLE_ADMIN':
        return [
          {
            path: '/dashboard/admin',
            icon: LayoutDashboard,
            label: 'Tổng quan',
          },
          { path: '/dashboard/admin/users', icon: Users, label: 'Người dùng' },
          {
            path: '/dashboard/admin/companies',
            icon: Building2,
            label: 'Công ty',
          },
          { path: '/dashboard/admin/jobs', icon: Briefcase, label: 'Việc làm' },
          {
            path: '/dashboard/admin/reports',
            icon: BarChart3,
            label: 'Báo cáo',
          },
          { path: '/dashboard/admin/config', icon: Shield, label: 'Cấu hình' },
        ]

      default:
        return []
    }
  }

  const navItems = getNavigationItems()

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-primary" />
              <span className="text-xl font-bold">SkillBridge</span>
            </Link>

            <div className="flex items-center gap-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative h-10 w-10 rounded-full"
                  >
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={user.avatar} alt={user.fullName} />
                      <AvatarFallback>{user.fullName.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {user.fullName}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Đăng xuất</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </nav>

      {/* Sidebar + Content */}
      <div className="pt-16 flex">
        {/* Sidebar */}
        <aside className="fixed left-0 top-16 bottom-0 w-64 border-r border-border bg-sidebar-background overflow-y-auto">
          <nav className="p-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-sidebar-accent text-sidebar-foreground'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              )
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 ml-64 p-8">{children}</main>
      </div>
    </div>
  )
}

export default DashboardLayout

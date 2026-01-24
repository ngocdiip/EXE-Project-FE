import { useToast } from '@/hooks/use-toast'
import { logout } from '@/lib/auth'
import { useAuthStore } from '@/stores/authStore'
import { LayoutDashboard, LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { user, isAuthenticated } = useAuthStore()
  const navigate = useNavigate()
  const { toast } = useToast()

  const handleSignOut = async () => {
    try {
      await logout()
      toast({
        title: 'Đã đăng xuất',
      })
      navigate('/')
    } catch (error) {
      toast({
        title: 'Lỗi',
        description: 'Không thể đăng xuất',
        variant: 'destructive',
      })
    }
  }

  const getDashboardPath = () => {
    if (!user) return '/'
    switch (user.role) {
      case 'ROLE_STUDENT':
        return '/dashboard/student'
      case 'ROLE_COMPANY':
        return '/dashboard/company'
      case 'ROLE_ADMIN':
        return '/dashboard/admin'
      default:
        return '/'
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary" />
            <span className="text-xl font-bold">SkillBridge</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/jobs"
              className="text-sm hover:text-primary transition-colors"
            >
              Việc làm
            </Link>
            <Link
              to="/features"
              className="text-sm hover:text-primary transition-colors"
            >
              Tính năng
            </Link>
            <Link
              to="/about"
              className="text-sm hover:text-primary transition-colors"
            >
              Về chúng tôi
            </Link>
            <Link
              to="/for-business"
              className="text-sm hover:text-primary transition-colors"
            >
              Dành cho doanh nghiệp
            </Link>
            <Link
              to="/contact"
              className="text-sm hover:text-primary transition-colors"
            >
              Liên hệ
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated && user ? (
              <>
                <Link to={getDashboardPath()}>
                  <Button variant="ghost" size="sm">
                    <LayoutDashboard className="w-4 h-4 mr-2" />
                    Dashboard
                  </Button>
                </Link>
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.avatar} alt={user.fullName} />
                    <AvatarFallback>{user.fullName.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium">{user.fullName}</span>
                </div>
                <Button variant="ghost" size="sm" onClick={handleSignOut}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Đăng xuất
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost">Đăng nhập</Button>
                </Link>
                <Link to="/login">
                  <Button>Đăng ký</Button>
                </Link>
              </>
            )}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link
              to="/jobs"
              className="block py-2 hover:text-primary transition-colors"
            >
              Việc làm
            </Link>
            <Link
              to="/features"
              className="block py-2 hover:text-primary transition-colors"
            >
              Tính năng
            </Link>
            <Link
              to="/about"
              className="block py-2 hover:text-primary transition-colors"
            >
              Về chúng tôi
            </Link>
            <Link
              to="/for-business"
              className="block py-2 hover:text-primary transition-colors"
            >
              Dành cho doanh nghiệp
            </Link>
            <Link
              to="/contact"
              className="block py-2 hover:text-primary transition-colors"
            >
              Liên hệ
            </Link>
            <div className="pt-4 flex flex-col gap-2">
              {isAuthenticated && user ? (
                <>
                  <div className="flex items-center gap-3 py-2 px-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.avatar} alt={user.fullName} />
                      <AvatarFallback>{user.fullName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium">{user.fullName}</span>
                  </div>
                  <Link to={getDashboardPath()}>
                    <Button variant="ghost" className="w-full">
                      <LayoutDashboard className="w-4 h-4 mr-2" />
                      Dashboard
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    onClick={handleSignOut}
                    className="w-full"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Đăng xuất
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/login">
                    <Button variant="ghost" className="w-full">
                      Đăng nhập
                    </Button>
                  </Link>
                  <Link to="/login">
                    <Button className="w-full">Đăng ký</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar

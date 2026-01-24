import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useToast } from '@/hooks/use-toast'
import { login, register } from '@/lib/auth'
import { useAuthStore } from '@/stores/authStore'
import { LoginRequest, RegisterRequest, UserRole } from '@/types'
import { Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Helmet } from 'react-helmet'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'

const Login = () => {
  const navigate = useNavigate()
  const { toast } = useToast()
  const { setAuth } = useAuthStore()
  const [isLoading, setIsLoading] = useState(false)

  const loginForm = useForm<LoginRequest>()
  const registerForm = useForm<RegisterRequest & { role: UserRole }>()

  const onLogin = async (data: LoginRequest) => {
    setIsLoading(true)
    try {
      const { user, token } = await login(data)
      setAuth(user, token)

      toast({
        title: 'Đăng nhập thành công!',
        description: `Chào mừng ${user.fullName}`,
      })

      // Navigate to appropriate dashboard
      switch (user.role) {
        case 'ROLE_STUDENT':
          navigate('/dashboard/student')
          break
        case 'ROLE_COMPANY':
          navigate('/dashboard/company')
          break
        case 'ROLE_ADMIN':
          navigate('/dashboard/admin')
          break
        default:
          navigate('/')
      }
    } catch (error: any) {
      toast({
        title: 'Đăng nhập thất bại',
        description: error.message || 'Có lỗi xảy ra',
        variant: 'destructive',
      })
    } finally {
      setIsLoading(false)
    }
  }

  const onRegister = async (data: RegisterRequest & { role: UserRole }) => {
    setIsLoading(true)
    try {
      const { user, token } = await register(data)
      setAuth(user, token)

      toast({
        title: 'Đăng ký thành công!',
        description: `Chào mừng ${user.fullName}`,
      })

      // Navigate to appropriate dashboard
      switch (user.role) {
        case 'ROLE_STUDENT':
          navigate('/dashboard/student')
          break
        case 'ROLE_COMPANY':
          navigate('/dashboard/company')
          break
        case 'ROLE_ADMIN':
          navigate('/dashboard/admin')
          break
        default:
          navigate('/')
      }
    } catch (error: any) {
      toast({
        title: 'Đăng ký thất bại',
        description: error.message || 'Có lỗi xảy ra',
        variant: 'destructive',
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Quick login buttons for demo
  const quickLogin = async (email: string) => {
    await onLogin({ email, password: 'demo123' })
  }

  return (
    <>
      <Helmet>
        <title>Đăng nhập - SkillBridge</title>
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/5 flex items-center justify-center p-4">
        <div className="w-full max-w-md space-y-6">
          {/* Logo & Title */}
          <div className="text-center space-y-2">
            <Link to="/" className="inline-flex items-center gap-2">
              <div className="w-12 h-12 rounded-xl bg-gradient-primary" />
              <span className="text-2xl font-bold">SkillBridge</span>
            </Link>
            <p className="text-muted-foreground">
              Ghép việc bằng AI cho sinh viên
            </p>
          </div>

          {/* Quick Demo Login */}
          <Card className="p-4 bg-primary/5 border-primary/20">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Sparkles className="h-4 w-4 text-primary" />
                <span>Demo nhanh (mock data)</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => quickLogin('student@skillbridge.com')}
                  disabled={isLoading}
                >
                  Student
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => quickLogin('company@skillbridge.com')}
                  disabled={isLoading}
                >
                  Company
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => quickLogin('admin@skillbridge.com')}
                  disabled={isLoading}
                >
                  Admin
                </Button>
              </div>
            </div>
          </Card>

          {/* Login/Register Forms */}
          <Card className="p-6">
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Đăng nhập</TabsTrigger>
                <TabsTrigger value="register">Đăng ký</TabsTrigger>
              </TabsList>

              {/* Login Form */}
              <TabsContent value="login">
                <form
                  onSubmit={loginForm.handleSubmit(onLogin)}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label htmlFor="login-email">Email</Label>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="email@example.com"
                      {...loginForm.register('email', { required: true })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-password">Mật khẩu</Label>
                    <Input
                      id="login-password"
                      type="password"
                      placeholder="••••••••"
                      {...loginForm.register('password', { required: true })}
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? 'Đang đăng nhập...' : 'Đăng nhập'}
                  </Button>
                </form>
              </TabsContent>

              {/* Register Form */}
              <TabsContent value="register">
                <form
                  onSubmit={registerForm.handleSubmit(onRegister)}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label htmlFor="register-name">Họ và tên</Label>
                    <Input
                      id="register-name"
                      placeholder="Nguyễn Văn A"
                      {...registerForm.register('fullName', { required: true })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="register-email">Email</Label>
                    <Input
                      id="register-email"
                      type="email"
                      placeholder="email@example.com"
                      {...registerForm.register('email', { required: true })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="register-password">Mật khẩu</Label>
                    <Input
                      id="register-password"
                      type="password"
                      placeholder="••••••••"
                      {...registerForm.register('password', { required: true })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="register-role">Vai trò</Label>
                    <Select
                      onValueChange={(value) =>
                        registerForm.setValue('role', value as UserRole)
                      }
                      defaultValue="ROLE_STUDENT"
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Chọn vai trò" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ROLE_STUDENT">Sinh viên</SelectItem>
                        <SelectItem value="ROLE_COMPANY">
                          Doanh nghiệp
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? 'Đang đăng ký...' : 'Đăng ký'}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </Card>

          {/* Back to home */}
          <div className="text-center">
            <Link
              to="/"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              ← Quay lại trang chủ
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default Login

import { Toaster as Sonner } from '@/components/ui/sonner'
import { Toaster } from '@/components/ui/toaster'
import { TooltipProvider } from '@/components/ui/tooltip'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

// Public Pages
import CompanyPage from '@/pages/CompanyPage'
import Login from '@/pages/Login'
import ProfileBusiness from '@/pages/ProfileBusiness'
import ProfileStudent from '@/pages/ProfileStudent'
import About from './pages/About'
import Auth from './pages/Auth'
import Contact from './pages/Contact'
import FeaturesPage from './pages/FeaturesPage'
import ForBusiness from './pages/ForBusiness'
import Index from './pages/Index'
import Jobs from './pages/Jobs'
import NotFound from './pages/NotFound'
import ProjectDetail from './pages/ProjectDetail'
import Projects from './pages/Projects'

// Dashboard Pages
import AdminDashboard from '@/pages/dashboard/admin/AdminDashboard'
import CompanyDashboard from '@/pages/dashboard/company/CompanyDashboard'
import CompanyReviewsPage from '@/pages/dashboard/company/CompanyReviewsPage'
import CompanySettingsPage from '@/pages/dashboard/company/CompanySettingsPage'
import StudentDashboard from '@/pages/dashboard/student/StudentDashboard'
import StudentMatches from '@/pages/dashboard/student/StudentMatches'
import StudentProfilePage from '@/pages/dashboard/student/StudentProfilePage'
import StudentReviewsPage from '@/pages/dashboard/student/StudentReviewsPage'

// Components
import RequireRole from '@/components/RequireRole'

const App = () => (
  <TooltipProvider>
    <Toaster />
    <Sonner />

    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Index />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<Jobs />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/for-business" element={<ForBusiness />} />
        <Route path="/company/:id" element={<CompanyPage />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />

        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Login />} />
        <Route path="/auth" element={<Auth />} />

        {/* Student Dashboard Routes */}
        <Route
          path="/dashboard/student"
          element={
            <RequireRole roles={['ROLE_STUDENT']}>
              <StudentDashboard />
            </RequireRole>
          }
        />
        <Route
          path="/dashboard/student/matches"
          element={
            <RequireRole roles={['ROLE_STUDENT']}>
              <StudentMatches />
            </RequireRole>
          }
        />
        <Route
          path="/dashboard/student/applications"
          element={
            <RequireRole roles={['ROLE_STUDENT']}>
              <StudentDashboard />
            </RequireRole>
          }
        />
        <Route
          path="/dashboard/student/projects"
          element={
            <RequireRole roles={['ROLE_STUDENT']}>
              <StudentDashboard />
            </RequireRole>
          }
        />
        <Route
          path="/dashboard/student/profile"
          element={
            <RequireRole roles={['ROLE_STUDENT']}>
              <StudentProfilePage />
            </RequireRole>
          }
        />
        <Route
          path="/dashboard/student/reviews"
          element={
            <RequireRole roles={['ROLE_STUDENT']}>
              <StudentReviewsPage />
            </RequireRole>
          }
        />

        {/* Company Dashboard Routes */}
        <Route
          path="/dashboard/company"
          element={
            <RequireRole roles={['ROLE_COMPANY']}>
              <CompanyDashboard />
            </RequireRole>
          }
        />
        <Route
          path="/dashboard/company/jobs"
          element={
            <RequireRole roles={['ROLE_COMPANY']}>
              <CompanyDashboard />
            </RequireRole>
          }
        />
        <Route
          path="/dashboard/company/candidates"
          element={
            <RequireRole roles={['ROLE_COMPANY']}>
              <CompanyDashboard />
            </RequireRole>
          }
        />
        <Route
          path="/dashboard/company/projects"
          element={
            <RequireRole roles={['ROLE_COMPANY']}>
              <CompanyDashboard />
            </RequireRole>
          }
        />
        <Route
          path="/dashboard/company/reviews"
          element={
            <RequireRole roles={['ROLE_COMPANY']}>
              <CompanyReviewsPage />
            </RequireRole>
          }
        />
        <Route
          path="/dashboard/company/settings"
          element={
            <RequireRole roles={['ROLE_COMPANY']}>
              <CompanySettingsPage />
            </RequireRole>
          }
        />

        {/* Admin Dashboard Routes */}
        <Route
          path="/dashboard/admin"
          element={
            <RequireRole roles={['ROLE_ADMIN']}>
              <AdminDashboard />
            </RequireRole>
          }
        />
        <Route
          path="/dashboard/admin/users"
          element={
            <RequireRole roles={['ROLE_ADMIN']}>
              <AdminDashboard />
            </RequireRole>
          }
        />
        <Route
          path="/dashboard/admin/companies"
          element={
            <RequireRole roles={['ROLE_ADMIN']}>
              <AdminDashboard />
            </RequireRole>
          }
        />
        <Route
          path="/dashboard/admin/jobs"
          element={
            <RequireRole roles={['ROLE_ADMIN']}>
              <AdminDashboard />
            </RequireRole>
          }
        />
        <Route
          path="/dashboard/admin/reports"
          element={
            <RequireRole roles={['ROLE_ADMIN']}>
              <AdminDashboard />
            </RequireRole>
          }
        />
        <Route
          path="/dashboard/admin/config"
          element={
            <RequireRole roles={['ROLE_ADMIN']}>
              <AdminDashboard />
            </RequireRole>
          }
        />

        {/* Legacy Profile Routes */}
        <Route path="/profile/student" element={<ProfileStudent />} />
        <Route path="/profile/business" element={<ProfileBusiness />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </TooltipProvider>
)

export default App

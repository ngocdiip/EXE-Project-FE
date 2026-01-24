# SkillBridge - AI-Powered Job Matching Platform

🚀 **Platform ghép việc làm bằng AI dành cho sinh viên Việt Nam**

## 📋 Tổng quan

SkillBridge là nền tảng kết nối sinh viên với các cơ hội việc làm freelance thông qua công nghệ AI matching. Hệ thống hỗ trợ 3 vai trò chính:

- **Student**: Tìm việc phù hợp, nhận AI suggestions, quản lý dự án
- **Company**: Đăng tin tuyển dụng, tìm ứng viên phù hợp, quản lý project
- **Admin**: Quản trị hệ thống, duyệt nội dung, xem thống kê

## 🛠 Tech Stack

- **Frontend Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + shadcn/ui
- **Routing**: React Router v6
- **State Management**: Zustand
- **Form Handling**: React Hook Form + Zod
- **HTTP Client**: Axios
- **UI Components**: Radix UI

## 📁 Cấu trúc dự án

```
src/
├── pages/                  # Route pages
│   ├── dashboard/
│   │   ├── student/       # Student dashboard pages
│   │   │   ├── StudentDashboard.tsx
│   │   │   ├── StudentProfilePage.tsx
│   │   │   ├── StudentReviewsPage.tsx
│   │   │   └── StudentMatches.tsx
│   │   ├── company/       # Company dashboard pages
│   │   │   ├── CompanyDashboard.tsx
│   │   │   ├── CompanyReviewsPage.tsx
│   │   │   └── CompanySettingsPage.tsx
│   │   └── admin/         # Admin dashboard pages
│   ├── Index.tsx          # Landing page
│   ├── Login.tsx          # Auth page
│   ├── Jobs.tsx           # Job listings
│   ├── CompanyPage.tsx    # Public company profile
│   └── ...
├── components/
│   ├── ai/                # AI components (MatchBar, SummaryBox, etc.)
│   ├── cards/             # Reusable card components
│   ├── forms/             # Form components
│   │   ├── ProfileForm.tsx
│   │   ├── CvUpload.tsx
│   │   └── CompanySettingsForm.tsx
│   ├── ratings/           # Rating & review components
│   │   ├── RatingSummary.tsx
│   │   ├── ReviewList.tsx
│   │   ├── CompanyRatingSummary.tsx
│   │   └── CompanyReviewList.tsx
│   ├── ui/                # shadcn/ui components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── RequireRole.tsx    # Route guard
├── layouts/
│   ├── PublicLayout.tsx   # Layout for public pages
│   └── DashboardLayout.tsx # Layout for dashboard
├── stores/
│   └── authStore.ts       # Zustand auth store
├── hooks/
│   ├── useAuth.tsx
│   ├── useToast.ts
│   └── useUpload.ts       # File upload hook
├── types/
│   ├── index.ts           # Main types
│   ├── student.ts         # Student-specific types
│   └── company.ts         # Company-specific types
├── mocks/
│   ├── data.ts            # General mock data
│   ├── studentData.ts     # Student mock data
│   └── companyData.ts     # Company mock data
├── lib/
│   ├── api.ts             # Axios instance & helpers
│   ├── auth.ts            # Auth service (mock)
│   └── utils.ts           # Utility functions
└── assets/
```

## 🚀 Quick Start

### 1. Cài đặt dependencies

```bash
npm install
```

### 2. Chạy development server

```bash
npm run dev
```

### 3. Build production

```bash
npm run build
```

### 4. Preview production build

```bash
npm run preview
```

## 🔐 Demo Login

Để test nhanh, sử dụng các tài khoản demo sau:

### Student Account

- **Email**: `student@skillbridge.com`
- **Password**: `demo123` (hoặc bất kỳ)

### Company Account

- **Email**: `company@skillbridge.com`
- **Password**: `demo123` (hoặc bất kỳ)

### Admin Account

- **Email**: `admin@skillbridge.com`
- **Password**: `demo123` (hoặc bất kỳ)

> 💡 **Lưu ý**: Hiện tại đang sử dụng mock authentication. Click vào nút "Quick Demo" trên trang login để login nhanh.

## 📱 Các tính năng chính

### 🎓 Student Dashboard

**Overview** (`/dashboard/student`)
- View job matches with AI scores
- See recent applications
- Track active projects
- Quick access to profile and reviews

**Profile Management** (`/dashboard/student/profile`)
- ✅ Edit personal information (name, bio, skills)
- ✅ Upload and manage CV (PDF, max 5MB)
- ✅ CV analysis with AI feedback
- ✅ Toast notifications on success

**Reviews** (`/dashboard/student/reviews`)
- ✅ View rating summary and aggregate
- ✅ List all reviews for student
- ✅ Filter and sort reviews
- ✅ Navigate to job details

**Job Matches** (`/dashboard/student/matches`)
- ✅ AI-powered job recommendations
- ✅ Match score with detailed reasoning
- ✅ Direct application from match list

**Applications** (`/dashboard/student/applications`)
- ✅ Track application status
- ✅ View job details
- ✅ Filter by status

**Projects** (`/dashboard/student/projects`)
- ✅ Monitor project progress
- ✅ View milestones
- ✅ Track budget and timeline

### 🏢 Company Dashboard

**Overview** (`/dashboard/company`)
- View active job postings
- See pending applications
- Track active projects
- Monitor company rating

**Job Management** (`/dashboard/company/jobs`)
- ✅ Create new job postings
- ✅ Edit existing jobs
- ✅ View applications per job
- ✅ Manage job status (OPEN/CLOSED/DRAFT)

**Candidates** (`/dashboard/company/candidates`)
- ✅ View all applicants
- ✅ AI match scores for each candidate
- ✅ Filter by job or status
- ✅ Review candidate profiles

**Reviews** (`/dashboard/company/reviews`)
- ✅ View overall rating (average + distribution)
- ✅ List all student reviews
- ✅ Filter by rating (1-5 stars)
- ✅ Filter by job position
- ✅ Sort by recent/oldest/rating
- ✅ Navigate to job details from reviews

**Settings** (`/dashboard/company/settings`)
- ✅ Edit company information (name, description, website)
- ✅ Upload company logo (PNG/JPG, max 2MB)
- ✅ Update company details (size, industry, location)
- ✅ Manage contact info (email, phone, address)
- ✅ Add/remove benefits
- ✅ Toast notifications on save

### 👨‍💼 Admin Dashboard

- ✅ Tổng quan hệ thống (KPI, charts)
- ✅ Quản lý users
- ✅ Quản lý companies
- ✅ Quản lý jobs (duyệt/từ chối)
- ✅ Báo cáo & thống kê
- ✅ Cấu hình hệ thống

### 🌐 Public Pages

- ✅ Landing page với hero, features, job listings
- ✅ Job listing & detail pages
- ✅ Company profile pages với reviews & AI summary
- ✅ About, Features, Contact pages
- ✅ For Business page

## 🎨 UI/UX Design

- **Design System**: Hoàn toàn theo shadcn/ui
- **Color Scheme**:
  - Primary: Purple (`hsl(262 83% 58%)`)
  - Accent: Cyan (`hsl(189 94% 43%)`)
- **Dark Mode**: Hỗ trợ dark mode
- **Responsive**: Mobile-first design

## 🤖 AI Components

### AiMatchBar

Progress bar hiển thị độ phù hợp với màu sắc thay đổi theo score.

```tsx
<AiMatchBar score={85} label="Match Score" />
```

### AiReasonPopover

Popover hiển thị lý do AI phân tích, điểm mạnh và concerns.

```tsx
<AiReasonPopover
  reasoning={['Kỹ năng React phù hợp 95%']}
  strengths={['React', 'TypeScript']}
  concerns={['Cần học thêm testing']}
/>
```

### AiSummaryBox

Card tổng hợp phân tích AI với highlights, warnings và recommendations.

```tsx
<AiSummaryBox
  title="AI Analysis"
  summary="..."
  highlights={[...]}
  warnings={[...]}
  recommendations={[...]}
/>
```

## 🔒 Role-based Access Control

Sử dụng component `RequireRole` để guard routes:

```tsx
<Route
  path="/dashboard/student"
  element={
    <RequireRole roles={['ROLE_STUDENT']}>
      <StudentDashboard />
    </RequireRole>
  }
/>
```

Roles: `ROLE_STUDENT`, `ROLE_COMPANY`, `ROLE_ADMIN`

## 📊 Mock Data

Tất cả data đang sử dụng mock từ `src/mocks/data.ts`:

- Users (3 demo accounts)
- Companies (FPT, VNG, Tiki)
- Jobs (5+ job listings)
- Applications
- Projects
- Reviews

## 🔄 State Management

Sử dụng Zustand cho auth state:

```tsx
import { useAuthStore } from '@/stores/authStore'

const { user, isAuthenticated, setAuth, clearAuth } = useAuthStore()
```

## 🌐 API Integration (Ready)

API layer đã được chuẩn bị sẵn trong `src/lib/api.ts`:

```tsx
import { apiGet, apiPost, apiPut, apiDelete } from '@/lib/api'

// Usage
const jobs = await apiGet<Job[]>('/jobs')
const newJob = await apiPost<Job>('/jobs', jobData)
```

> Hiện tại đang mock, chỉ cần thay đổi base URL và remove mock logic khi có backend.

## 🎯 Roadmap

- [ ] Tích hợp backend API thật
- [ ] Implement real AI matching algorithm
- [ ] Payment integration
- [ ] Chat system
- [ ] Notifications
- [ ] Email service
- [ ] Advanced analytics

## 🐛 Troubleshooting

### Build errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Port already in use

```bash
# Change port in vite.config.ts or use different port
npm run dev -- --port 3001
```

## 📄 License

MIT License - See LICENSE file for details

## 👥 Contributors

- **Team SkillBridge** - EXE101 Project

---

**Made with ❤️ by FPT University Students**

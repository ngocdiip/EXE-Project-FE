import {
  Application,
  Company,
  Job,
  Project,
  Review,
  StudentProfile,
  User,
} from '@/types'

// ============= USERS =============
export const mockUsers: User[] = [
  {
    id: 'user-1',
    email: 'student@skillbridge.com',
    role: 'ROLE_STUDENT',
    fullName: 'Nguyễn Văn An',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=student1',
    createdAt: '2024-01-15T00:00:00Z',
  },
  {
    id: 'user-2',
    email: 'company@skillbridge.com',
    role: 'ROLE_COMPANY',
    fullName: 'FPT Software',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=FPT',
    createdAt: '2024-01-10T00:00:00Z',
  },
  {
    id: 'user-3',
    email: 'admin@skillbridge.com',
    role: 'ROLE_ADMIN',
    fullName: 'Admin User',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
    createdAt: '2024-01-01T00:00:00Z',
  },
]

// ============= COMPANIES =============
export const mockCompanies: Company[] = [
  {
    id: 'company-1',
    name: 'FPT Software',
    logo: 'https://api.dicebear.com/7.x/initials/svg?seed=FPT',
    description: 'Công ty công nghệ hàng đầu Việt Nam',
    website: 'https://fptsoftware.com',
    size: '1000+',
    industry: 'Technology',
    location: 'Hà Nội, Việt Nam',
    benefits: ['Lương cao', 'Bảo hiểm đầy đủ', 'Môi trường trẻ trung'],
    rating: 4.5,
    reviewCount: 128,
    createdAt: '2024-01-10T00:00:00Z',
  },
  {
    id: 'company-2',
    name: 'VNG Corporation',
    logo: 'https://api.dicebear.com/7.x/initials/svg?seed=VNG',
    description: 'Tập đoàn công nghệ hàng đầu',
    website: 'https://vng.com.vn',
    size: '500-1000',
    industry: 'Gaming & Technology',
    location: 'TP.HCM, Việt Nam',
    benefits: ['Remote friendly', 'Team building', 'Đào tạo chuyên nghiệp'],
    rating: 4.7,
    reviewCount: 95,
    createdAt: '2024-01-12T00:00:00Z',
  },
  {
    id: 'company-3',
    name: 'Tiki',
    logo: 'https://api.dicebear.com/7.x/initials/svg?seed=Tiki',
    description: 'Sàn thương mại điện tử lớn nhất VN',
    website: 'https://tiki.vn',
    size: '200-500',
    industry: 'E-commerce',
    location: 'TP.HCM, Việt Nam',
    benefits: ['Startup culture', 'Fast growth', 'Competitive salary'],
    rating: 4.3,
    reviewCount: 67,
    createdAt: '2024-01-14T00:00:00Z',
  },
]

// ============= JOBS =============
export const mockJobs: Job[] = [
  {
    id: 'job-1',
    companyId: 'company-1',
    company: mockCompanies[0],
    title: 'Frontend Developer - React',
    description:
      'Chúng tôi đang tìm kiếm Frontend Developer có kinh nghiệm với React để xây dựng các ứng dụng web hiện đại.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'REST API'],
    budgetMin: 15000000,
    budgetMax: 25000000,
    currency: 'VND',
    location: 'Hà Nội',
    type: 'HYBRID',
    status: 'OPEN',
    duration: '3-6 tháng',
    createdAt: '2024-02-01T00:00:00Z',
    updatedAt: '2024-02-01T00:00:00Z',
  },
  {
    id: 'job-2',
    companyId: 'company-2',
    company: mockCompanies[1],
    title: 'Backend Developer - Node.js',
    description:
      'Cần Backend Developer giỏi Node.js để phát triển hệ thống microservices.',
    skills: ['Node.js', 'Express', 'MongoDB', 'Docker'],
    budgetMin: 18000000,
    budgetMax: 30000000,
    currency: 'VND',
    location: 'TP.HCM',
    type: 'REMOTE',
    status: 'OPEN',
    duration: '6 tháng',
    createdAt: '2024-02-02T00:00:00Z',
    updatedAt: '2024-02-02T00:00:00Z',
  },
  {
    id: 'job-3',
    companyId: 'company-3',
    company: mockCompanies[2],
    title: 'UI/UX Designer',
    description: 'Thiết kế giao diện người dùng cho ứng dụng mobile và web.',
    skills: ['Figma', 'UI/UX', 'Prototyping', 'User Research'],
    budgetMin: 12000000,
    budgetMax: 20000000,
    currency: 'VND',
    location: 'TP.HCM',
    type: 'ONSITE',
    status: 'OPEN',
    duration: '4 tháng',
    createdAt: '2024-02-03T00:00:00Z',
    updatedAt: '2024-02-03T00:00:00Z',
  },
  {
    id: 'job-4',
    companyId: 'company-1',
    company: mockCompanies[0],
    title: 'Full Stack Developer',
    description: 'Phát triển cả frontend và backend cho hệ thống quản lý.',
    skills: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    budgetMin: 20000000,
    budgetMax: 35000000,
    currency: 'VND',
    location: 'Hà Nội',
    type: 'HYBRID',
    status: 'OPEN',
    duration: '6-12 tháng',
    createdAt: '2024-02-04T00:00:00Z',
    updatedAt: '2024-02-04T00:00:00Z',
  },
  {
    id: 'job-5',
    companyId: 'company-2',
    company: mockCompanies[1],
    title: 'Mobile Developer - React Native',
    description: 'Phát triển ứng dụng mobile đa nền tảng.',
    skills: ['React Native', 'TypeScript', 'Redux', 'Firebase'],
    budgetMin: 16000000,
    budgetMax: 28000000,
    currency: 'VND',
    location: 'TP.HCM',
    type: 'REMOTE',
    status: 'OPEN',
    duration: '5 tháng',
    createdAt: '2024-02-05T00:00:00Z',
    updatedAt: '2024-02-05T00:00:00Z',
  },
]

// ============= STUDENT PROFILES =============
export const mockStudentProfiles: StudentProfile[] = [
  {
    id: 'student-1',
    userId: 'user-1',
    fullName: 'Nguyễn Văn An',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=student1',
    bio: 'Sinh viên năm 4 chuyên ngành Công nghệ Thông tin, đam mê phát triển web.',
    skills: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS'],
    education: 'Đại học FPT - CNTT',
    experience: '2 năm làm freelance',
    portfolio: 'https://portfolio.example.com',
    github: 'https://github.com/nguyenvanan',
    linkedin: 'https://linkedin.com/in/nguyenvanan',
    cvAnalysis: {
      strengths: [
        'Kỹ năng React tốt',
        'Có kinh nghiệm thực tế',
        'Portfolio ấn tượng',
      ],
      weaknesses: ['Thiếu kinh nghiệm Backend', 'Chưa có chứng chỉ'],
      suggestions: ['Học thêm Node.js', 'Tham gia các dự án lớn hơn'],
      skillsDetected: ['React', 'TypeScript', 'Tailwind CSS', 'Git'],
      score: 85,
    },
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-02-01T00:00:00Z',
  },
]

// ============= APPLICATIONS =============
export const mockApplications: Application[] = [
  {
    id: 'app-1',
    jobId: 'job-1',
    job: mockJobs[0],
    studentId: 'student-1',
    student: mockStudentProfiles[0],
    coverLetter: 'Tôi rất quan tâm đến vị trí này...',
    status: 'PENDING',
    matchScore: 87,
    aiReasoning: [
      'Kỹ năng React và TypeScript phù hợp 95%',
      'Có kinh nghiệm với Tailwind CSS',
      'Portfolio chứng minh năng lực thực tế',
    ],
    createdAt: '2024-02-06T00:00:00Z',
    updatedAt: '2024-02-06T00:00:00Z',
  },
  {
    id: 'app-2',
    jobId: 'job-2',
    job: mockJobs[1],
    studentId: 'student-1',
    student: mockStudentProfiles[0],
    coverLetter: 'Mặc dù chưa có nhiều kinh nghiệm Backend...',
    status: 'REVIEWING',
    matchScore: 65,
    aiReasoning: [
      'Có kinh nghiệm Node.js cơ bản',
      'Cần học thêm về MongoDB và Docker',
      'Tiềm năng phát triển tốt',
    ],
    createdAt: '2024-02-07T00:00:00Z',
    updatedAt: '2024-02-08T00:00:00Z',
  },
]

// ============= PROJECTS =============
export const mockProjects: Project[] = [
  {
    id: 'project-1',
    jobId: 'job-1',
    job: mockJobs[0],
    studentId: 'student-1',
    student: mockStudentProfiles[0],
    companyId: 'company-1',
    company: mockCompanies[0],
    title: 'Xây dựng Dashboard Admin',
    description: 'Phát triển giao diện quản trị cho hệ thống CRM',
    status: 'IN_PROGRESS',
    progress: 65,
    milestones: [
      {
        id: 'm1',
        title: 'Setup dự án',
        description: 'Cài đặt môi trường và cấu trúc ban đầu',
        dueDate: '2024-02-10T00:00:00Z',
        status: 'COMPLETED',
        completedAt: '2024-02-09T00:00:00Z',
      },
      {
        id: 'm2',
        title: 'Thiết kế UI Components',
        description: 'Tạo các component tái sử dụng',
        dueDate: '2024-02-20T00:00:00Z',
        status: 'COMPLETED',
        completedAt: '2024-02-19T00:00:00Z',
      },
      {
        id: 'm3',
        title: 'Tích hợp API',
        description: 'Kết nối với backend API',
        dueDate: '2024-03-01T00:00:00Z',
        status: 'IN_PROGRESS',
      },
      {
        id: 'm4',
        title: 'Testing & Deploy',
        description: 'Kiểm thử và triển khai',
        dueDate: '2024-03-15T00:00:00Z',
        status: 'PENDING',
      },
    ],
    budget: 20000000,
    startDate: '2024-02-05T00:00:00Z',
    endDate: '2024-03-15T00:00:00Z',
    createdAt: '2024-02-05T00:00:00Z',
    updatedAt: '2024-02-25T00:00:00Z',
  },
]

// ============= REVIEWS =============
export const mockReviews: Review[] = [
  {
    id: 'review-1',
    companyId: 'company-1',
    company: mockCompanies[0],
    studentId: 'student-1',
    student: mockStudentProfiles[0],
    authorId: 'student-1',
    authorName: 'Nguyễn Văn An',
    authorRole: 'STUDENT',
    rating: 5,
    comment:
      'Môi trường làm việc tuyệt vời, đồng nghiệp thân thiện, dự án thú vị.',
    tags: ['Môi trường tốt', 'Đồng nghiệp hỗ trợ', 'Dự án thực tế'],
    projectId: 'project-1',
    createdAt: '2024-02-20T00:00:00Z',
    updatedAt: '2024-02-20T00:00:00Z',
  },
  {
    id: 'review-2',
    companyId: 'company-1',
    company: mockCompanies[0],
    authorId: 'user-4',
    authorName: 'Trần Thị Bình',
    authorRole: 'STUDENT',
    rating: 4,
    comment: 'Công ty uy tín, trả lương đúng hạn. Tuy nhiên deadline hơi gấp.',
    tags: ['Uy tín', 'Lương đúng hạn', 'Deadline gấp'],
    createdAt: '2024-02-18T00:00:00Z',
    updatedAt: '2024-02-18T00:00:00Z',
  },
  {
    id: 'review-3',
    companyId: 'company-2',
    company: mockCompanies[1],
    authorId: 'user-5',
    authorName: 'Lê Văn Cường',
    authorRole: 'STUDENT',
    rating: 5,
    comment: 'Remote 100%, linh hoạt giờ giấc. Học được rất nhiều từ senior.',
    tags: ['Remote', 'Linh hoạt', 'Senior giỏi'],
    createdAt: '2024-02-15T00:00:00Z',
    updatedAt: '2024-02-15T00:00:00Z',
  },
]

// ============= HELPER FUNCTIONS =============
export const getMockUserByEmail = (email: string): User | undefined => {
  return mockUsers.find((u) => u.email === email)
}

export const getMockJobsByCompany = (companyId: string): Job[] => {
  return mockJobs.filter((j) => j.companyId === companyId)
}

export const getMockApplicationsByStudent = (
  studentId: string
): Application[] => {
  return mockApplications.filter((a) => a.studentId === studentId)
}

export const getMockProjectsByStudent = (studentId: string): Project[] => {
  return mockProjects.filter((p) => p.studentId === studentId)
}

export const getMockReviewsByCompany = (companyId: string): Review[] => {
  return mockReviews.filter((r) => r.companyId === companyId)
}

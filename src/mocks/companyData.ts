import { CompanyRatingAggregate, CompanyReview, CompanySettings } from '@/types/company'

// ============= COMPANY REVIEWS =============
export const mockCompanyReviews: CompanyReview[] = [
  {
    id: 'company-review-1',
    companyId: 'company-1',
    studentId: 'student-1',
    studentName: 'Nguyễn Văn An',
    studentAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=student1',
    jobId: 'job-1',
    jobTitle: 'Frontend Developer - React',
    rating: 5,
    comment: 'Môi trường làm việc tuyệt vời, đồng nghiệp thân thiện, dự án thực tế và học được rất nhiều. Mentor hỗ trợ tận tình, quy trình làm việc chuyên nghiệp.',
    tags: ['Môi trường tốt', 'Đồng nghiệp hỗ trợ', 'Dự án thực tế', 'Mentor tốt'],
    projectId: 'project-1',
    createdAt: '2024-02-20T00:00:00Z',
    updatedAt: '2024-02-20T00:00:00Z',
  },
  {
    id: 'company-review-2',
    companyId: 'company-1',
    studentId: 'student-2',
    studentName: 'Trần Thị Bình',
    studentAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=student2',
    jobId: 'job-1',
    jobTitle: 'Frontend Developer - React',
    rating: 4,
    comment: 'Công ty uy tín, trả lương đúng hạn. Tuy nhiên deadline hơi gấp, cần cải thiện về quản lý thời gian dự án.',
    tags: ['Uy tín', 'Lương đúng hạn', 'Deadline gấp'],
    createdAt: '2024-02-18T00:00:00Z',
    updatedAt: '2024-02-18T00:00:00Z',
  },
  {
    id: 'company-review-3',
    companyId: 'company-1',
    studentId: 'student-3',
    studentName: 'Lê Văn Cường',
    studentAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=student3',
    jobId: 'job-4',
    jobTitle: 'Full Stack Developer',
    rating: 5,
    comment: 'Dự án thử thách và thú vị. Team lead rất giỏi, học được nhiều best practices. Công ty đầu tư tốt vào đào tạo nhân viên.',
    tags: ['Dự án thú vị', 'Team lead giỏi', 'Đào tạo tốt'],
    createdAt: '2024-02-15T00:00:00Z',
    updatedAt: '2024-02-15T00:00:00Z',
  },
  {
    id: 'company-review-4',
    companyId: 'company-1',
    studentId: 'student-4',
    studentName: 'Phạm Thị Dung',
    studentAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=student4',
    jobId: 'job-1',
    jobTitle: 'Frontend Developer - React',
    rating: 5,
    comment: 'Cơ hội tốt cho sinh viên mới ra trường. Được làm việc với công nghệ mới, văn hóa công ty trẻ trung và năng động.',
    tags: ['Cơ hội tốt', 'Công nghệ mới', 'Văn hóa trẻ'],
    createdAt: '2024-02-12T00:00:00Z',
    updatedAt: '2024-02-12T00:00:00Z',
  },
  {
    id: 'company-review-5',
    companyId: 'company-1',
    studentId: 'student-5',
    studentName: 'Hoàng Văn Em',
    studentAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=student5',
    jobId: 'job-4',
    jobTitle: 'Full Stack Developer',
    rating: 4,
    comment: 'Lương thưởng hấp dẫn, phúc lợi tốt. Có thể linh hoạt về giờ giấc nhưng đôi khi communication chưa rõ ràng.',
    tags: ['Lương tốt', 'Phúc lợi', 'Linh hoạt', 'Communication'],
    createdAt: '2024-02-10T00:00:00Z',
    updatedAt: '2024-02-10T00:00:00Z',
  },
  {
    id: 'company-review-6',
    companyId: 'company-1',
    studentId: 'student-6',
    studentName: 'Ngô Thị Phượng',
    studentAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=student6',
    jobId: 'job-1',
    jobTitle: 'Frontend Developer - React',
    rating: 3,
    comment: 'Dự án khá tốt nhưng thiếu tài liệu hướng dẫn. Phải tự tìm hiểu nhiều, không có onboarding rõ ràng.',
    tags: ['Thiếu tài liệu', 'Tự học nhiều'],
    createdAt: '2024-02-08T00:00:00Z',
    updatedAt: '2024-02-08T00:00:00Z',
  },
]

// ============= COMPANY RATING AGGREGATE =============
export const mockCompanyRatingAggregate: CompanyRatingAggregate = {
  averageRating: 4.3,
  totalReviews: 6,
  ratingDistribution: {
    '5': 3,
    '4': 2,
    '3': 1,
    '2': 0,
    '1': 0,
  },
}

// ============= COMPANY SETTINGS =============
export const mockCompanySettings: CompanySettings = {
  id: 'company-1',
  name: 'FPT Software',
  logo: 'https://api.dicebear.com/7.x/initials/svg?seed=FPT',
  description: 'Công ty công nghệ hàng đầu Việt Nam, chuyên phát triển phần mềm và cung cấp giải pháp công nghệ cho doanh nghiệp.',
  website: 'https://fptsoftware.com',
  size: '1000+',
  industry: 'Technology',
  location: 'Hà Nội, Việt Nam',
  benefits: [
    'Lương cao, cạnh tranh',
    'Bảo hiểm đầy đủ',
    'Môi trường trẻ trung, năng động',
    'Đào tạo chuyên nghiệp',
    'Team building hàng quý',
    'Du lịch hàng năm',
  ],
  email: 'contact@fptsoftware.com',
  phone: '024 1234 5678',
  address: 'Tòa nhà FPT, 17 Duy Tân, Cầu Giấy, Hà Nội',
}

// ============= MOCK API FUNCTIONS =============

export const getCompanyReviews = (companyId: string): CompanyReview[] => {
  return mockCompanyReviews.filter(r => r.companyId === companyId)
}

export const getCompanyRatingAggregate = (companyId: string): CompanyRatingAggregate => {
  if (companyId === 'company-1') {
    return mockCompanyRatingAggregate
  }
  return {
    averageRating: 0,
    totalReviews: 0,
    ratingDistribution: { '5': 0, '4': 0, '3': 0, '2': 0, '1': 0 },
  }
}

export const getCompanySettings = (companyId: string): CompanySettings | null => {
  if (companyId === 'company-1') {
    return mockCompanySettings
  }
  return null
}

export const updateCompanySettings = async (
  companyId: string,
  settings: Partial<CompanySettings>
): Promise<{ success: boolean; data?: CompanySettings }> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  // Mock success
  return {
    success: true,
    data: { ...mockCompanySettings, ...settings },
  }
}

export const uploadCompanyLogo = async (
  companyId: string,
  file: File
): Promise<{ success: boolean; url?: string }> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  // Mock success
  const mockUrl = `https://api.dicebear.com/7.x/initials/svg?seed=${Date.now()}`
  return {
    success: true,
    url: mockUrl,
  }
}

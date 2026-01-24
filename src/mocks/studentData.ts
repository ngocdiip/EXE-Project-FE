import { RatingAggregate, StudentProfile, StudentReview } from '@/types/student'

// ============= STUDENT PROFILES =============
export const mockStudentProfile: StudentProfile = {
  id: 'student-profile-1',
  userId: 'user-1',
  name: 'Nguyễn Văn An',
  email: 'student@skillbridge.com',
  avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=student1',
  university: 'Đại học FPT',
  year: 4,
  major: 'Công nghệ Thông tin',
  desiredRole: 'Frontend Developer',
  skills: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Git', 'Figma'],
  links: {
    github: 'https://github.com/nguyenvanan',
    portfolio: 'https://portfolio.nguyenvanan.dev',
    linkedin: 'https://linkedin.com/in/nguyenvanan',
    figma: 'https://figma.com/@nguyenvanan',
  },
  bio: 'Sinh viên năm 4 chuyên ngành CNTT, đam mê phát triển web hiện đại. Có kinh nghiệm 2 năm làm freelance với các dự án React và TypeScript. Mong muốn tìm kiếm cơ hội thực tập và làm việc tại các công ty công nghệ.',
  cvUrl: 'https://example.com/cv/nguyen-van-an.pdf',
  cvFileName: 'CV_NguyenVanAn_2024.pdf',
  createdAt: '2024-01-15T00:00:00Z',
  updatedAt: '2024-11-10T00:00:00Z',
}

// ============= STUDENT REVIEWS =============
export const mockStudentReviews: StudentReview[] = [
  {
    id: 'review-s1',
    company: {
      id: 'company-1',
      name: 'FPT Software',
      logo: 'https://api.dicebear.com/7.x/initials/svg?seed=FPT',
    },
    job: {
      id: 'job-1',
      title: 'Frontend Developer - React',
    },
    rating: 5,
    comment:
      'Nguyễn Văn An là một developer rất xuất sắc. Code sạch, giao tiếp tốt, luôn hoàn thành đúng deadline. Rất recommend cho các dự án React.',
    tags: ['Chuyên nghiệp', 'Đúng deadline', 'Kỹ thuật tốt', 'Giao tiếp tốt'],
    createdAt: '2024-10-15T00:00:00Z',
    projectId: 'project-1',
  },
  {
    id: 'review-s2',
    company: {
      id: 'company-2',
      name: 'VNG Corporation',
      logo: 'https://api.dicebear.com/7.x/initials/svg?seed=VNG',
    },
    job: {
      id: 'job-2',
      title: 'Backend Developer - Node.js',
    },
    rating: 4,
    comment:
      'Developer trẻ đầy tiềm năng. Code quality tốt, tuy nhiên cần cải thiện thêm về kinh nghiệm backend. Nhìn chung là một partner đáng tin cậy.',
    tags: ['Tiềm năng', 'Học hỏi nhanh', 'Nhiệt tình'],
    createdAt: '2024-09-20T00:00:00Z',
  },
  {
    id: 'review-s3',
    company: {
      id: 'company-3',
      name: 'Tiki',
      logo: 'https://api.dicebear.com/7.x/initials/svg?seed=Tiki',
    },
    job: {
      id: 'job-3',
      title: 'UI/UX Designer',
    },
    rating: 5,
    comment:
      'Mặc dù chuyên về dev nhưng An có eye for design rất tốt. Đã hỗ trợ team design rất nhiều trong việc implement UI components. Highly recommended!',
    tags: ['Đa năng', 'UI tốt', 'Team player'],
    createdAt: '2024-08-10T00:00:00Z',
  },
  {
    id: 'review-s4',
    company: {
      id: 'company-1',
      name: 'FPT Software',
      logo: 'https://api.dicebear.com/7.x/initials/svg?seed=FPT',
    },
    job: {
      id: 'job-4',
      title: 'Full Stack Developer',
    },
    rating: 5,
    comment:
      'Lần thứ 2 làm việc với An và vẫn rất hài lòng. Developer đáng tin cậy, luôn proactive trong công việc.',
    tags: ['Đáng tin cậy', 'Proactive', 'Full-stack'],
    createdAt: '2024-07-05T00:00:00Z',
  },
]

// ============= RATING AGGREGATE =============
export const mockRatingAggregate: RatingAggregate = {
  avg: 4.75,
  total: 4,
  dist: {
    5: 3,
    4: 1,
    3: 0,
    2: 0,
    1: 0,
  },
}

// ============= HELPER FUNCTIONS =============
export const calculateRatingAggregate = (
  reviews: StudentReview[]
): RatingAggregate => {
  const total = reviews.length
  if (total === 0) {
    return {
      avg: 0,
      total: 0,
      dist: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    }
  }

  const dist = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
  let sum = 0

  reviews.forEach((review) => {
    const rating = Math.min(5, Math.max(1, Math.round(review.rating))) as
      | 1
      | 2
      | 3
      | 4
      | 5
    dist[rating]++
    sum += review.rating
  })

  return {
    avg: sum / total,
    total,
    dist,
  }
}

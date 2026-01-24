// ============= COMPANY TYPES =============

export interface CompanyReview {
  id: string
  companyId: string
  studentId: string
  studentName: string
  studentAvatar?: string
  jobId?: string
  jobTitle?: string
  rating: number
  comment: string
  tags: string[]
  projectId?: string
  createdAt: string
  updatedAt: string
}

export interface CompanyRatingAggregate {
  averageRating: number
  totalReviews: number
  ratingDistribution: {
    '5': number
    '4': number
    '3': number
    '2': number
    '1': number
  }
}

export interface CompanySettings {
  id: string
  name: string
  logo?: string
  description: string
  website?: string
  size?: string
  industry?: string
  location?: string
  benefits?: string[]
  email?: string
  phone?: string
  address?: string
}

export interface CompanyReviewFilters {
  rating?: number
  jobId?: string
  sortBy?: 'recent' | 'rating' | 'oldest'
}

export interface StudentProfile {
  id: string
  userId: string
  name: string
  email: string
  avatarUrl?: string
  university?: string
  year?: number
  major?: string
  desiredRole?: string
  skills: string[]
  links?: {
    github?: string
    portfolio?: string
    figma?: string
    linkedin?: string
  }
  bio?: string
  cvUrl?: string
  cvFileName?: string
  createdAt: string
  updatedAt: string
}

export interface StudentReview {
  id: string
  company: {
    id: string
    name: string
    logo?: string
  }
  job: {
    id: string
    title: string
  }
  rating: number
  comment: string
  tags?: string[]
  createdAt: string
  projectId?: string
}

export interface RatingAggregate {
  avg: number
  total: number
  dist: {
    1: number
    2: number
    3: number
    4: number
    5: number
  }
}

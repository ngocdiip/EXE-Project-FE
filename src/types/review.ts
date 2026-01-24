export interface Review {
  id: string
  companyId: string
  company?: {
    id: string
    name: string
    logo?: string
  }
  studentId?: string
  jobId?: string
  job?: {
    id: string
    title: string
  }
  authorId: string
  authorName: string
  authorRole: 'STUDENT' | 'COMPANY'
  rating: number
  comment: string
  tags: string[]
  projectId?: string
  createdAt: string
  updatedAt: string
}

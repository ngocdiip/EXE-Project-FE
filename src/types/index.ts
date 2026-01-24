// ============= ROLES =============
export type UserRole = 'ROLE_STUDENT' | 'ROLE_COMPANY' | 'ROLE_ADMIN'

// ============= USER & AUTH =============
export interface User {
  id: string
  email: string
  role: UserRole
  fullName: string
  avatar?: string
  createdAt: string
}

export interface AuthToken {
  accessToken: string
  refreshToken: string
  expiresIn: number
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  fullName: string
  role: UserRole
}

// ============= COMPANY =============
export interface Company {
  id: string
  name: string
  logo?: string
  description: string
  website?: string
  size?: string
  industry?: string
  location?: string
  benefits?: string[]
  rating?: number
  reviewCount?: number
  createdAt: string
}

// ============= JOB =============
export interface Job {
  id: string
  companyId: string
  company?: Company
  title: string
  description: string
  skills: string[]
  budgetMin?: number
  budgetMax?: number
  currency?: string
  location?: string
  type?: 'REMOTE' | 'ONSITE' | 'HYBRID'
  status: 'OPEN' | 'CLOSED' | 'DRAFT'
  duration?: string
  createdAt: string
  updatedAt: string
}

// ============= STUDENT PROFILE =============
export interface StudentProfile {
  id: string
  userId: string
  fullName: string
  avatar?: string
  bio?: string
  skills: string[]
  education?: string
  experience?: string
  portfolio?: string
  github?: string
  linkedin?: string
  resumeUrl?: string
  cvAnalysis?: CVAnalysis
  createdAt: string
  updatedAt: string
}

export interface CVAnalysis {
  strengths: string[]
  weaknesses: string[]
  suggestions: string[]
  skillsDetected: string[]
  score: number
}

// ============= APPLICATION =============
export interface Application {
  id: string
  jobId: string
  job?: Job
  studentId: string
  student?: StudentProfile
  coverLetter?: string
  status: 'PENDING' | 'REVIEWING' | 'ACCEPTED' | 'REJECTED'
  matchScore?: number
  aiReasoning?: string[]
  createdAt: string
  updatedAt: string
}

// ============= PROJECT =============
export interface Project {
  id: string
  jobId: string
  job?: Job
  studentId: string
  student?: StudentProfile
  companyId: string
  company?: Company
  title: string
  description: string
  status: 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
  progress: number
  milestones: Milestone[]
  budget?: number
  startDate: string
  endDate?: string
  createdAt: string
  updatedAt: string
}

export interface Milestone {
  id: string
  title: string
  description?: string
  dueDate: string
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED'
  completedAt?: string
}

// ============= REVIEW =============
export interface Review {
  id: string
  companyId: string
  company?: Company
  studentId?: string
  student?: StudentProfile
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

// ============= AI MATCH =============
export interface AIMatch {
  jobId: string
  job?: Job
  matchScore: number
  reasoning: string[]
  strengths: string[]
  concerns: string[]
  recommendation:
    | 'HIGHLY_RECOMMENDED'
    | 'RECOMMENDED'
    | 'CONSIDER'
    | 'NOT_RECOMMENDED'
}

// ============= ANALYTICS & STATS =============
export interface DashboardStats {
  totalJobs?: number
  totalApplications?: number
  totalProjects?: number
  totalUsers?: number
  totalCompanies?: number
  activeProjects?: number
  pendingApplications?: number
  completedProjects?: number
}

// ============= API RESPONSE =============
export interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

export interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// ============= FILTERS =============
export interface JobFilters {
  search?: string
  skills?: string[]
  location?: string
  type?: Job['type']
  budgetMin?: number
  budgetMax?: number
  companyId?: string
}

export interface ApplicationFilters {
  status?: Application['status']
  jobId?: string
  studentId?: string
}

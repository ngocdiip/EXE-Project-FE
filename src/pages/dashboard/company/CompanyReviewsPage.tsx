import { CompanyRatingAggregate, CompanyReview, CompanyReviewFilters } from '@/types/company'
import { CompanyRatingSummary } from '@/components/ratings/CompanyRatingSummary'
import { CompanyReviewList } from '@/components/ratings/CompanyReviewList'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import DashboardLayout from '@/layouts/DashboardLayout'
import {
  getCompanyRatingAggregate,
  getCompanyReviews,
} from '@/mocks/companyData'
import { getMockJobsByCompany } from '@/mocks/data'
import { Filter, Star } from 'lucide-react'
import { useState } from 'react'
import { Helmet } from 'react-helmet'

const CompanyReviewsPage = () => {
  // Mock company ID
  const companyId = 'company-1'
  
  // Fetch data
  const allReviews = getCompanyReviews(companyId)
  const ratingAggregate = getCompanyRatingAggregate(companyId)
  const jobs = getMockJobsByCompany(companyId)

  // Filters
  const [filters, setFilters] = useState<CompanyReviewFilters>({
    sortBy: 'recent',
  })

  // Apply filters
  const filterReviews = (reviews: CompanyReview[]): CompanyReview[] => {
    let filtered = [...reviews]

    // Filter by rating
    if (filters.rating) {
      filtered = filtered.filter((r) => r.rating === filters.rating)
    }

    // Filter by job
    if (filters.jobId) {
      filtered = filtered.filter((r) => r.jobId === filters.jobId)
    }

    // Sort
    switch (filters.sortBy) {
      case 'recent':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
      case 'oldest':
        filtered.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
        break
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating)
        break
    }

    return filtered
  }

  const filteredReviews = filterReviews(allReviews)

  const resetFilters = () => {
    setFilters({
      sortBy: 'recent',
    })
  }

  const hasActiveFilters = filters.rating || filters.jobId

  return (
    <>
      <Helmet>
        <title>Đánh giá - Company Dashboard | SkillBridge</title>
      </Helmet>

      <DashboardLayout>
        <div className="space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold">Đánh giá từ sinh viên</h1>
            <p className="text-muted-foreground mt-2">
              Xem và quản lý đánh giá từ sinh viên đã làm việc với công ty
            </p>
          </div>

          {/* Rating Summary */}
          <CompanyRatingSummary ratingAggregate={ratingAggregate} />

          {/* Filters */}
          <Card className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <Filter className="h-5 w-5 text-muted-foreground" />
              <h3 className="font-semibold">Bộ lọc</h3>
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={resetFilters}
                >
                  Xóa bộ lọc
                </Button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Filter by Rating */}
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Đánh giá
                </label>
                <Select
                  value={filters.rating?.toString() || 'all'}
                  onValueChange={(value) =>
                    setFilters({
                      ...filters,
                      rating: value === 'all' ? undefined : parseInt(value),
                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Tất cả" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả</SelectItem>
                    {[5, 4, 3, 2, 1].map((rating) => (
                      <SelectItem key={rating} value={rating.toString()}>
                        <div className="flex items-center gap-2">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          {rating} sao
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Filter by Job */}
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Vị trí tuyển dụng
                </label>
                <Select
                  value={filters.jobId || 'all'}
                  onValueChange={(value) =>
                    setFilters({
                      ...filters,
                      jobId: value === 'all' ? undefined : value,
                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Tất cả" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả vị trí</SelectItem>
                    {jobs.map((job) => (
                      <SelectItem key={job.id} value={job.id}>
                        {job.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Sort By */}
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Sắp xếp theo
                </label>
                <Select
                  value={filters.sortBy}
                  onValueChange={(value) =>
                    setFilters({
                      ...filters,
                      sortBy: value as CompanyReviewFilters['sortBy'],
                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recent">Mới nhất</SelectItem>
                    <SelectItem value="oldest">Cũ nhất</SelectItem>
                    <SelectItem value="rating">Đánh giá cao nhất</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          {/* Reviews List */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">
                {filteredReviews.length} đánh giá
              </h2>
            </div>
            <CompanyReviewList reviews={filteredReviews} />
          </div>
        </div>
      </DashboardLayout>
    </>
  )
}

export default CompanyReviewsPage

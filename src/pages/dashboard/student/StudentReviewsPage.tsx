import RatingSummary from '@/components/ratings/RatingSummary'
import ReviewList from '@/components/ratings/ReviewList'
import DashboardLayout from '@/layouts/DashboardLayout'
import { mockRatingAggregate, mockStudentReviews } from '@/mocks/studentData'
import { Helmet } from 'react-helmet'

const StudentReviewsPage = () => {
  return (
    <>
      <Helmet>
        <title>Đánh giá | Student Dashboard</title>
      </Helmet>

      <DashboardLayout>
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold">Đánh giá của bạn</h1>
            <p className="text-muted-foreground mt-2">
              Xem các đánh giá từ doanh nghiệp sau khi hoàn thành dự án
            </p>
          </div>

          {/* Rating Summary */}
          <RatingSummary aggregate={mockRatingAggregate} />

          {/* Reviews List */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">
              Tất cả đánh giá ({mockStudentReviews.length})
            </h2>
            <ReviewList reviews={mockStudentReviews} />
          </div>
        </div>
      </DashboardLayout>
    </>
  )
}

export default StudentReviewsPage

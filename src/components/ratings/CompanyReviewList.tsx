import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { CompanyReview } from '@/types/company'
import { Calendar, Star } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface CompanyReviewListProps {
  reviews: CompanyReview[]
}

export const CompanyReviewList = ({ reviews }: CompanyReviewListProps) => {
  const navigate = useNavigate()

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  if (reviews.length === 0) {
    return (
      <Card className="p-12 text-center">
        <p className="text-muted-foreground">Chưa có đánh giá nào</p>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <Card key={review.id} className="p-6 hover:shadow-md transition-shadow">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <img
                src={review.studentAvatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
                alt={review.studentName}
                className="w-12 h-12 rounded-full"
              />
              <div>
                <h4 className="font-semibold">{review.studentName}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-4 w-4 ${
                          star <= review.rating
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {review.rating}/5
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              {formatDate(review.createdAt)}
            </div>
          </div>

          {/* Job Info */}
          {review.jobTitle && (
            <div className="mb-3">
              <p className="text-sm text-muted-foreground">
                Vị trí: <span className="font-medium text-foreground">{review.jobTitle}</span>
              </p>
            </div>
          )}

          {/* Comment */}
          <p className="text-sm leading-relaxed mb-4">{review.comment}</p>

          {/* Tags */}
          {review.tags && review.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {review.tags.map((tag, index) => (
                <Badge key={index} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Actions */}
          {review.jobId && (
            <div className="flex justify-end">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate(`/jobs/${review.jobId}`)}
              >
                Xem tin tuyển dụng →
              </Button>
            </div>
          )}
        </Card>
      ))}
    </div>
  )
}

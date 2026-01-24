import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { StudentReview } from '@/types/student'
import { Briefcase, Star } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface ReviewListProps {
  reviews: StudentReview[]
}

const ReviewList = ({ reviews }: ReviewListProps) => {
  const navigate = useNavigate()

  if (reviews.length === 0) {
    return (
      <Card className="p-12 text-center">
        <div className="text-muted-foreground">
          <Star className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>Chưa có đánh giá nào</p>
        </div>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <Card key={review.id} className="p-6 hover:shadow-md transition-shadow">
          <div className="space-y-4">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarImage
                    src={review.company.logo}
                    alt={review.company.name}
                  />
                  <AvatarFallback>
                    {review.company.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-semibold">{review.company.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {review.job.title}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 justify-end">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < review.rating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {new Date(review.createdAt).toLocaleDateString('vi-VN')}
                </p>
              </div>
            </div>

            {/* Comment */}
            <p className="text-sm leading-relaxed">{review.comment}</p>

            {/* Tags */}
            {review.tags && review.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {review.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}

            {/* Action */}
            <div className="flex items-center justify-between pt-2 border-t">
              <div className="text-sm text-muted-foreground">
                {review.projectId && 'Từ dự án đã hoàn thành'}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate(`/jobs/${review.job.id}`)}
              >
                <Briefcase className="h-4 w-4 mr-2" />
                Xem công việc
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}

export default ReviewList

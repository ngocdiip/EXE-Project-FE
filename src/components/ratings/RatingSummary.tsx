import { Card } from '@/components/ui/card'
import { RatingAggregate } from '@/types/student'
import { Star } from 'lucide-react'

interface RatingSummaryProps {
  aggregate: RatingAggregate
}

const RatingSummary = ({ aggregate }: RatingSummaryProps) => {
  const getPercentage = (count: number) => {
    if (aggregate.total === 0) return 0
    return (count / aggregate.total) * 100
  }

  return (
    <Card className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left: Overall Rating */}
        <div className="flex flex-col items-center justify-center space-y-3">
          <div className="text-center">
            <div className="text-6xl font-bold text-primary">
              {aggregate.avg.toFixed(1)}
            </div>
            <div className="flex items-center justify-center gap-1 mt-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-6 w-6 ${
                    i < Math.round(aggregate.avg)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              {aggregate.total} đánh giá
            </p>
          </div>
        </div>

        {/* Right: Distribution */}
        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map((rating) => {
            const count = aggregate.dist[rating as 1 | 2 | 3 | 4 | 5]
            const percentage = getPercentage(count)

            return (
              <div key={rating} className="flex items-center gap-3">
                <div className="flex items-center gap-1 w-16">
                  <span className="text-sm font-medium">{rating}</span>
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                </div>
                <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-400 transition-all"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <div className="w-12 text-sm text-muted-foreground text-right">
                  {count}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </Card>
  )
}

export default RatingSummary

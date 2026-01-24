import AiMatchBar from '@/components/ai/AiMatchBar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Job } from '@/types'
import { Briefcase, Clock, DollarSign, MapPin } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface JobCardProps {
  job: Job
  matchScore?: number
  showMatchScore?: boolean
}

const JobCard = ({ job, matchScore, showMatchScore = false }: JobCardProps) => {
  const navigate = useNavigate()

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: job.currency || 'VND',
    }).format(amount)
  }

  return (
    <Card
      className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
      onClick={() => navigate(`/jobs/${job.id}`)}
    >
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start gap-4">
          {job.company?.logo && (
            <img
              src={job.company.logo}
              alt={job.company.name}
              className="w-12 h-12 rounded-lg object-cover"
            />
          )}
          <div className="flex-1">
            <h3 className="text-lg font-semibold hover:text-primary transition-colors">
              {job.title}
            </h3>
            <p className="text-sm text-muted-foreground">{job.company?.name}</p>
          </div>
          <Badge variant={job.status === 'OPEN' ? 'default' : 'secondary'}>
            {job.status === 'OPEN' ? 'Đang tuyển' : 'Đã đóng'}
          </Badge>
        </div>

        {/* Match Score */}
        {showMatchScore && matchScore !== undefined && (
          <AiMatchBar score={matchScore} label="Độ phù hợp" />
        )}

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2">
          {job.description}
        </p>

        {/* Skills */}
        <div className="flex flex-wrap gap-2">
          {job.skills.slice(0, 4).map((skill, index) => (
            <Badge key={index} variant="outline">
              {skill}
            </Badge>
          ))}
          {job.skills.length > 4 && (
            <Badge variant="outline">+{job.skills.length - 4}</Badge>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          {job.location && (
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              <span>{job.location}</span>
            </div>
          )}
          {job.type && (
            <div className="flex items-center gap-1">
              <Briefcase className="h-4 w-4" />
              <span>{job.type}</span>
            </div>
          )}
          {job.budgetMin && job.budgetMax && (
            <div className="flex items-center gap-1">
              <DollarSign className="h-4 w-4" />
              <span>
                {formatCurrency(job.budgetMin)} -{' '}
                {formatCurrency(job.budgetMax)}
              </span>
            </div>
          )}
          {job.duration && (
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{job.duration}</span>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button
            className="flex-1"
            onClick={(e) => {
              e.stopPropagation()
              navigate(`/jobs/${job.id}`)
            }}
          >
            Xem chi tiết
          </Button>
          {showMatchScore && (
            <Button
              variant="outline"
              onClick={(e) => {
                e.stopPropagation()
                // Apply logic
              }}
            >
              Ứng tuyển
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}

export default JobCard

import { Progress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'

interface AiMatchBarProps {
  score: number
  label?: string
  className?: string
}

const AiMatchBar = ({
  score,
  label = 'Match Score',
  className,
}: AiMatchBarProps) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getProgressColor = (score: number) => {
    if (score >= 80) return 'bg-green-600'
    if (score >= 60) return 'bg-yellow-600'
    return 'bg-red-600'
  }

  return (
    <div className={cn('space-y-2', className)}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">
          {label}
        </span>
        <span className={cn('text-2xl font-bold', getScoreColor(score))}>
          {score}%
        </span>
      </div>
      <Progress value={score} className="h-2">
        <div
          className={cn(
            'h-full rounded-full transition-all',
            getProgressColor(score)
          )}
          style={{ width: `${score}%` }}
        />
      </Progress>
    </div>
  )
}

export default AiMatchBar

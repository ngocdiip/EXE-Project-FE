import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { AlertCircle, CheckCircle, Sparkles, TrendingUp } from 'lucide-react'

interface AiSummaryBoxProps {
  title?: string
  summary: string
  highlights?: string[]
  warnings?: string[]
  recommendations?: string[]
}

const AiSummaryBox = ({
  title = 'AI Summary',
  summary,
  highlights = [],
  warnings = [],
  recommendations = [],
}: AiSummaryBoxProps) => {
  return (
    <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <Sparkles className="h-5 w-5 text-primary" />
          </div>
          <h3 className="text-lg font-semibold">{title}</h3>
          <Badge variant="secondary" className="ml-auto">
            AI Powered
          </Badge>
        </div>

        {/* Summary Text */}
        <p className="text-sm text-muted-foreground leading-relaxed">
          {summary}
        </p>

        {/* Highlights */}
        {highlights.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium text-green-600">
              <CheckCircle className="h-4 w-4" />
              <span>Điểm nổi bật:</span>
            </div>
            <ul className="space-y-1 ml-6">
              {highlights.map((highlight, index) => (
                <li
                  key={index}
                  className="text-sm text-muted-foreground flex items-start gap-2"
                >
                  <span className="text-green-600 mt-0.5">✓</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Warnings */}
        {warnings.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium text-yellow-600">
              <AlertCircle className="h-4 w-4" />
              <span>Lưu ý:</span>
            </div>
            <ul className="space-y-1 ml-6">
              {warnings.map((warning, index) => (
                <li
                  key={index}
                  className="text-sm text-muted-foreground flex items-start gap-2"
                >
                  <span className="text-yellow-600 mt-0.5">⚠</span>
                  <span>{warning}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Recommendations */}
        {recommendations.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium text-primary">
              <TrendingUp className="h-4 w-4" />
              <span>Đề xuất:</span>
            </div>
            <ul className="space-y-1 ml-6">
              {recommendations.map((recommendation, index) => (
                <li
                  key={index}
                  className="text-sm text-muted-foreground flex items-start gap-2"
                >
                  <span className="text-primary mt-0.5">→</span>
                  <span>{recommendation}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Card>
  )
}

export default AiSummaryBox

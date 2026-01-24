import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Sparkles } from 'lucide-react'

interface AiReasonPopoverProps {
  reasoning: string[]
  strengths?: string[]
  concerns?: string[]
}

const AiReasonPopover = ({
  reasoning,
  strengths = [],
  concerns = [],
}: AiReasonPopoverProps) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-sm">AI Analysis</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="start">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <h4 className="font-semibold">Phân tích AI</h4>
          </div>

          {reasoning.length > 0 && (
            <div className="space-y-2">
              <h5 className="text-sm font-medium text-muted-foreground">
                Lý do phù hợp:
              </h5>
              <ul className="space-y-1">
                {reasoning.map((reason, index) => (
                  <li key={index} className="text-sm flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {strengths.length > 0 && (
            <div className="space-y-2">
              <h5 className="text-sm font-medium text-green-600">Điểm mạnh:</h5>
              <div className="flex flex-wrap gap-2">
                {strengths.map((strength, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="text-green-600 border-green-600"
                  >
                    {strength}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {concerns.length > 0 && (
            <div className="space-y-2">
              <h5 className="text-sm font-medium text-yellow-600">
                Cần lưu ý:
              </h5>
              <div className="flex flex-wrap gap-2">
                {concerns.map((concern, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="text-yellow-600 border-yellow-600"
                  >
                    {concern}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}

export default AiReasonPopover

import AiMatchBar from '@/components/ai/AiMatchBar'
import AiReasonPopover from '@/components/ai/AiReasonPopover'
import JobCard from '@/components/cards/JobCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import DashboardLayout from '@/layouts/DashboardLayout'
import { mockJobs } from '@/mocks/data'
import { Search, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Helmet } from 'react-helmet'

const StudentMatches = () => {
  const [search, setSearch] = useState('')

  // Generate random match scores for demo
  const jobsWithScores = mockJobs
    .map((job) => ({
      job,
      matchScore: Math.floor(Math.random() * 30) + 70, // 70-100
      reasoning: [
        `Kỹ năng ${job.skills[0]} phù hợp 95%`,
        'Kinh nghiệm phù hợp với yêu cầu',
        'Vị trí địa lý thuận lợi',
      ],
      strengths: job.skills.slice(0, 2),
      concerns: ['Cần học thêm về testing'],
    }))
    .sort((a, b) => b.matchScore - a.matchScore)

  return (
    <>
      <Helmet>
        <title>AI Matching | Student Dashboard</title>
      </Helmet>

      <DashboardLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-2">
                <Sparkles className="h-8 w-8 text-primary" />
                AI Matching
              </h1>
              <p className="text-muted-foreground mt-2">
                Các công việc được AI đề xuất dựa trên hồ sơ của bạn
              </p>
            </div>
          </div>

          {/* Search & Filters */}
          <Card className="p-4">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Tìm kiếm công việc..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline">
                <Sparkles className="h-4 w-4 mr-2" />
                Re-analyze
              </Button>
            </div>
          </Card>

          {/* Match Score Summary */}
          <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-2">
                  Điểm match trung bình
                </h3>
                <p className="text-sm text-muted-foreground">
                  Dựa trên {jobsWithScores.length} công việc phù hợp
                </p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold text-primary">
                  {Math.floor(
                    jobsWithScores.reduce(
                      (sum, item) => sum + item.matchScore,
                      0
                    ) / jobsWithScores.length
                  )}
                  %
                </div>
                <Badge variant="secondary" className="mt-2">
                  Excellent Match
                </Badge>
              </div>
            </div>
          </Card>

          {/* Jobs List */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">
              {jobsWithScores.length} công việc phù hợp
            </h2>

            <div className="space-y-4">
              {jobsWithScores.map((item, index) => (
                <Card key={item.job.id} className="p-6">
                  <div className="space-y-4">
                    {/* Match Score Header */}
                    <div className="flex items-center justify-between">
                      <Badge variant={index < 3 ? 'default' : 'secondary'}>
                        #{index + 1} Match
                      </Badge>
                      <AiReasonPopover
                        reasoning={item.reasoning}
                        strengths={item.strengths}
                        concerns={item.concerns}
                      />
                    </div>

                    {/* Match Bar */}
                    <AiMatchBar score={item.matchScore} label="Độ phù hợp AI" />

                    {/* Job Card */}
                    <JobCard job={item.job} showMatchScore={false} />
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </DashboardLayout>
    </>
  )
}

export default StudentMatches

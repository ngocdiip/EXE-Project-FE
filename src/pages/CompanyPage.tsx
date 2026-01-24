import AiSummaryBox from '@/components/ai/AiSummaryBox'
import JobCard from '@/components/cards/JobCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import PublicLayout from '@/layouts/PublicLayout'
import {
  getMockJobsByCompany,
  getMockReviewsByCompany,
  mockCompanies,
} from '@/mocks/data'
import { Briefcase, Globe, MapPin, Star, Users } from 'lucide-react'
import { Helmet } from 'react-helmet'
import { useParams } from 'react-router-dom'

const CompanyPage = () => {
  const { id } = useParams<{ id: string }>()
  const company = mockCompanies.find((c) => c.id === id)
  const jobs = company ? getMockJobsByCompany(company.id) : []
  const reviews = company ? getMockReviewsByCompany(company.id) : []

  if (!company) {
    return (
      <PublicLayout>
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold">Không tìm thấy công ty</h1>
        </div>
      </PublicLayout>
    )
  }

  const averageRating = company.rating || 0

  return (
    <>
      <Helmet>
        <title>{company.name} | SkillBridge</title>
        <meta name="description" content={company.description} />
      </Helmet>

      <PublicLayout>
        <div className="min-h-screen">
          {/* Hero Section */}
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 py-16">
            <div className="container">
              <div className="flex items-start gap-8">
                {/* Logo */}
                <img
                  src={company.logo}
                  alt={company.name}
                  className="w-32 h-32 rounded-2xl shadow-lg object-cover bg-white"
                />

                {/* Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <h1 className="text-4xl font-bold">{company.name}</h1>
                    <Badge variant="secondary" className="text-base px-3 py-1">
                      {company.industry}
                    </Badge>
                  </div>

                  <p className="text-lg text-muted-foreground mb-6">
                    {company.description}
                  </p>

                  <div className="flex flex-wrap gap-6 text-sm">
                    {company.location && (
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span>{company.location}</span>
                      </div>
                    )}
                    {company.size && (
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{company.size} nhân viên</span>
                      </div>
                    )}
                    {company.website && (
                      <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-muted-foreground" />
                        <a
                          href={company.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          Website
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-4 mt-6">
                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      <span className="text-2xl font-bold">
                        {averageRating.toFixed(1)}
                      </span>
                    </div>
                    <span className="text-muted-foreground">
                      ({company.reviewCount} đánh giá)
                    </span>
                  </div>
                </div>

                {/* CTA */}
                <div className="space-y-3">
                  <Button size="lg" className="w-full">
                    <Briefcase className="h-4 w-4 mr-2" />
                    Xem việc làm
                  </Button>
                  <Button size="lg" variant="outline" className="w-full">
                    Theo dõi
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="container py-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                <Tabs defaultValue="jobs" className="w-full">
                  <TabsList className="w-full">
                    <TabsTrigger value="jobs" className="flex-1">
                      Việc làm ({jobs.length})
                    </TabsTrigger>
                    <TabsTrigger value="reviews" className="flex-1">
                      Đánh giá ({reviews.length})
                    </TabsTrigger>
                    <TabsTrigger value="about" className="flex-1">
                      Về công ty
                    </TabsTrigger>
                  </TabsList>

                  {/* Jobs Tab */}
                  <TabsContent value="jobs" className="space-y-4 mt-6">
                    {jobs.length > 0 ? (
                      jobs.map((job) => <JobCard key={job.id} job={job} />)
                    ) : (
                      <Card className="p-12 text-center text-muted-foreground">
                        Chưa có tin tuyển dụng nào
                      </Card>
                    )}
                  </TabsContent>

                  {/* Reviews Tab */}
                  <TabsContent value="reviews" className="space-y-4 mt-6">
                    {reviews.length > 0 ? (
                      reviews.map((review) => (
                        <Card key={review.id} className="p-6">
                          <div className="space-y-4">
                            {/* Header */}
                            <div className="flex items-start justify-between">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                  <span className="font-semibold text-primary">
                                    {review.authorName.charAt(0)}
                                  </span>
                                </div>
                                <div>
                                  <h4 className="font-semibold">
                                    {review.authorName}
                                  </h4>
                                  <p className="text-sm text-muted-foreground">
                                    {new Date(
                                      review.createdAt
                                    ).toLocaleDateString('vi-VN')}
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center gap-1">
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
                            </div>

                            {/* Comment */}
                            <p className="text-sm">{review.comment}</p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2">
                              {review.tags.map((tag, index) => (
                                <Badge key={index} variant="outline">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </Card>
                      ))
                    ) : (
                      <Card className="p-12 text-center text-muted-foreground">
                        Chưa có đánh giá nào
                      </Card>
                    )}
                  </TabsContent>

                  {/* About Tab */}
                  <TabsContent value="about" className="space-y-6 mt-6">
                    <Card className="p-6">
                      <h3 className="text-lg font-semibold mb-4">Về công ty</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {company.description}
                      </p>
                    </Card>

                    {company.benefits && company.benefits.length > 0 && (
                      <Card className="p-6">
                        <h3 className="text-lg font-semibold mb-4">Phúc lợi</h3>
                        <ul className="space-y-2">
                          {company.benefits.map((benefit, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <span className="text-primary mt-1">✓</span>
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </Card>
                    )}
                  </TabsContent>
                </Tabs>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* AI Summary */}
                <AiSummaryBox
                  title="AI Phân tích Công ty"
                  summary={`${company.name} là một trong những công ty hàng đầu trong lĩnh vực ${company.industry}. Với đội ngũ ${company.size} nhân viên, công ty đang có xu hướng phát triển mạnh mẽ.`}
                  highlights={[
                    'Đánh giá cao từ nhân viên cũ',
                    'Môi trường làm việc chuyên nghiệp',
                    'Cơ hội thăng tiến tốt',
                  ]}
                  warnings={['Deadline đôi khi khá gấp']}
                  recommendations={[
                    'Phù hợp với sinh viên năm cuối',
                    'Yêu cầu kỹ năng chuyên môn cao',
                  ]}
                />

                {/* Quick Stats */}
                <Card className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Thống kê</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Việc làm đang tuyển
                      </span>
                      <span className="font-semibold">
                        {jobs.filter((j) => j.status === 'OPEN').length}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Tổng đánh giá
                      </span>
                      <span className="font-semibold">{reviews.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Rating trung bình
                      </span>
                      <span className="font-semibold">
                        {averageRating.toFixed(1)} ⭐
                      </span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </PublicLayout>
    </>
  )
}

export default CompanyPage

import { Helmet } from "react-helmet"
import { Star, StarHalf, StarOff, Briefcase } from "lucide-react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"

const businessProfile = {
  name: "Công ty TNHH ABC",
  avatarInitials: "AB",
  location: "Hà Nội",
  industry: "Công nghệ & Giáo dục",
  bio: "Công ty chuyên xây dựng các nền tảng giáo dục số và ứng dụng phục vụ sinh viên.",
  rating: 4.6,
  totalReviews: 31,
  benefits: ["Thanh toán đúng hạn", "Feedback nhanh", "Cơ hội full-time"],
  stats: [
    { label: "Job đã đăng", value: "28" },
    { label: "Sinh viên hợp tác", value: "40+" },
    { label: "Tỉ lệ đánh giá 5★", value: "82%" },
  ],
}

const reviews = [
  {
    id: 1,
    author: "Trần Thị B",
    rating: 5,
    comment: "Brief rõ ràng, phản hồi nhanh và thanh toán đúng hạn.",
    createdAt: "2025-10-01",
    projectTitle: "Thiết kế landing page",
    tags: ["Thanh toán đúng hạn", "Feedback nhanh"],
  },
  {
    id: 2,
    author: "Lê Văn C",
    rating: 4.5,
    comment: "Môi trường làm việc thân thiện, quy trình rõ ràng.",
    createdAt: "2025-09-05",
    projectTitle: "Xây dựng trang blog",
    tags: ["Tài liệu rõ", "Hợp tác tốt"],
  },
]

const renderStars = (rating: number) => {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5
  const empty = 5 - full - (half ? 1 : 0)
  return (
    <div className="flex gap-1">
      {[...Array(full)].map((_, i) => (
        <Star key={`f${i}`} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      ))}
      {half && <StarHalf className="w-4 h-4 fill-yellow-400 text-yellow-400" />}
      {[...Array(empty)].map((_, i) => (
        <StarOff key={`e${i}`} className="w-4 h-4 text-muted-foreground" />
      ))}
    </div>
  )
}

const ProfileBusiness = () => {
  const { toast } = useToast()

  return (
    <>
      <Helmet>
        <title>Hồ sơ doanh nghiệp | SkillBridge</title>
      </Helmet>
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="container mx-auto px-4 pt-24 pb-12 flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* LEFT */}
            <div className="space-y-6">
              <Card>
                <CardHeader className="flex gap-4 items-start">
                  <Avatar className="w-16 h-16">
                    <AvatarFallback>{businessProfile.avatarInitials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle>{businessProfile.name}</CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4" />
                      {businessProfile.industry}
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm mb-3">{businessProfile.bio}</p>
                  <div className="grid grid-cols-3 gap-3">
                    {businessProfile.stats.map((s) => (
                      <div key={s.label}>
                        <p className="text-lg font-bold">{s.value}</p>
                        <p className="text-xs text-muted-foreground">{s.label}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Lợi ích khi hợp tác</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {businessProfile.benefits.map((b) => (
                    <Badge key={b} variant="outline">
                      {b}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* RIGHT */}
            <div className="space-y-6 lg:col-span-2">
              <Card>
                <CardHeader className="flex justify-between items-center">
                  <div>
                    <CardTitle>Đánh giá từ sinh viên</CardTitle>
                    <CardDescription>{businessProfile.totalReviews} lượt đánh giá</CardDescription>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold">{businessProfile.rating}</p>
                    {renderStars(businessProfile.rating)}
                  </div>
                </CardHeader>
                <CardContent>
                  <Textarea placeholder="Viết đánh giá (demo)" className="mb-3" />
                  <Button
                    onClick={() =>
                      toast({
                        title: "Demo thôi 😄",
                        description: "Chức năng đánh giá sẽ hoạt động khi có backend.",
                      })
                    }
                  >
                    Gửi đánh giá
                  </Button>
                </CardContent>
              </Card>

              <Tabs defaultValue="reviews">
                <TabsList>
                  <TabsTrigger value="reviews">Nhận xét</TabsTrigger>
                  <TabsTrigger value="activity">Hoạt động</TabsTrigger>
                </TabsList>
                <TabsContent value="reviews">
                  <ScrollArea className="h-[400px] pr-4">
                    {reviews.map((r) => (
                      <div key={r.id}>
                        <div className="flex justify-between mb-2">
                          <div>
                            <p className="font-medium">{r.author}</p>
                            <p className="text-xs text-muted-foreground">
                              {r.projectTitle} • {r.createdAt}
                            </p>
                          </div>
                          {renderStars(r.rating)}
                        </div>
                        <p className="text-sm mb-2">{r.comment}</p>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {r.tags.map((t) => (
                            <Badge key={t} variant="outline">
                              {t}
                            </Badge>
                          ))}
                        </div>
                        <Separator className="mb-3" />
                      </div>
                    ))}
                  </ScrollArea>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  )
}

export default ProfileBusiness

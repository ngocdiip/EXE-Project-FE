import { Helmet } from "react-helmet"
import { Star, StarHalf, StarOff, GraduationCap, MapPin, Clock } from "lucide-react"

import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { useToast } from "@/hooks/use-toast"
// import { useAuth } from "@/hooks/useAuth"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

const studentProfile = {
  name: "Nguyễn Văn A",
  avatarInitials: "NA",
  location: "TP. Hồ Chí Minh",
  major: "Kỹ thuật phần mềm",
  university: "ĐH FPT",
  bio: "Sinh viên năm 3, yêu thích Frontend, UI/UX và các dự án thực tế.",
  rating: 4.8,
  totalReviews: 23,
  skills: ["React", "TypeScript", "Tailwind CSS", "Node.js", "UI/UX"],
  stats: [
    { label: "Dự án đã hoàn thành", value: "12" },
    { label: "Tỉ lệ đúng hạn", value: "96%" },
    { label: "Thời gian phản hồi", value: "< 2 giờ" },
  ],
}

const reviews = [
  {
    id: 1,
    author: "Công ty XYZ",
    rating: 5,
    comment:
      "Làm việc rất chuyên nghiệp, chủ động đề xuất giải pháp và giao đúng deadline.",
    createdAt: "2025-10-10",
    projectTitle: "Landing page tuyển dụng",
    tags: ["Đúng hạn", "Chủ động", "Chất lượng cao"],
  },
  {
    id: 2,
    author: "Startup E-Learning",
    rating: 4.5,
    comment:
      "Code sạch, dễ maintain. Communication đôi lúc hơi chậm nhưng vẫn trong kiểm soát.",
    createdAt: "2025-09-22",
    projectTitle: "Dashboard quản lý khóa học",
    tags: ["Code sạch", "Hợp tác tốt"],
  },
]

const renderStars = (rating: number) => {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5
  const empty = 5 - full - (half ? 1 : 0)

  return (
    <div className="flex gap-1">
      {[...Array(full)].map((_, i) => (
        <Star
          key={`f-${i}`}
          className="w-4 h-4 fill-yellow-400 text-yellow-400"
        />
      ))}
      {half && (
        <StarHalf className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      )}
      {[...Array(empty)].map((_, i) => (
        <StarOff
          key={`e-${i}`}
          className="w-4 h-4 text-muted-foreground"
        />
      ))}
    </div>
  )
}

const ProfileStudent = () => {
//   const { user } = useAuth()
  const { toast } = useToast()

  // Chặn nếu chưa đăng nhập
//   if (!user) {
//     return (
//       <div className="min-h-screen flex flex-col">
//         <Navbar />
//         <main className="flex-1 flex items-center justify-center px-4">
//           <Card className="max-w-md w-full">
//             <CardHeader>
//               <CardTitle>Cần đăng nhập</CardTitle>
//               <CardDescription>
//                 Vui lòng đăng nhập để xem hồ sơ sinh viên.
//               </CardDescription>
//             </CardHeader>
//           </Card>
//         </main>
//         <Footer />
//       </div>
//     )
//   }

  return (
    <>
      <Helmet>
        <title>Hồ sơ sinh viên | SkillBridge</title>
        <meta
          name="description"
          content="Xem hồ sơ sinh viên, chỉ số đánh giá và nhận xét từ doanh nghiệp."
        />
      </Helmet>

      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />

        <main className="container mx-auto px-4 pt-24 pb-12 flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Cột trái: thông tin sinh viên */}
            <div className="space-y-6">
              <Card>
                <CardHeader className="flex gap-4 items-start">
                  <Avatar className="w-16 h-16">
                    <AvatarFallback className="text-lg">
                      {studentProfile.avatarInitials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle>{studentProfile.name}</CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <GraduationCap className="w-4 h-4" />
                      <span>{studentProfile.university}</span>
                    </CardDescription>
                    <CardDescription className="flex items-center gap-1 mt-1">
                      <MapPin className="w-4 h-4" />
                      <span>{studentProfile.location}</span>
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    {studentProfile.bio}
                  </p>

                  <div className="space-y-2">
                    <p className="text-xs uppercase text-muted-foreground font-semibold">
                      Chỉ số tổng quan
                    </p>
                    <div className="grid grid-cols-3 gap-3">
                      {studentProfile.stats.map((s) => (
                        <div key={s.label}>
                          <p className="text-lg font-bold">{s.value}</p>
                          <p className="text-xs text-muted-foreground">
                            {s.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Kỹ năng</CardTitle>
                  <CardDescription>
                    Những kỹ năng thường được đánh giá cao.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {studentProfile.skills.map((skill) => (
                    <Badge key={skill} variant="outline">
                      {skill}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Cột phải: đánh giá & nhận xét */}
            <div className="space-y-6 lg:col-span-2">
              <Card>
                <CardHeader className="flex items-center justify-between gap-4">
                  <div>
                    <CardTitle>Đánh giá & nhận xét</CardTitle>
                    <CardDescription>
                      {studentProfile.totalReviews} lượt đánh giá từ doanh nghiệp
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold">
                      {studentProfile.rating.toFixed(1)}
                    </p>
                    <div className="flex items-center justify-end gap-2">
                      {renderStars(studentProfile.rating)}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Dựa trên {reviews.length} đánh giá gần đây
                    </p>
                  </div>
                </CardHeader>
                <CardContent>
                  <Textarea
                    placeholder="Viết đánh giá (demo, chưa lưu DB)..."
                    className="mb-3"
                  />
                  <Button
                    onClick={() =>
                      toast({
                        title: "Demo thôi 😄",
                        description:
                          "Chức năng gửi đánh giá sẽ hoạt động khi nối backend.",
                      })
                    }
                  >
                    Gửi đánh giá
                  </Button>
                </CardContent>
              </Card>

              <Tabs defaultValue="reviews">
                <TabsList>
                  <TabsTrigger value="reviews">Nhận xét chi tiết</TabsTrigger>
                  <TabsTrigger value="activity">Hoạt động</TabsTrigger>
                </TabsList>

                <TabsContent value="reviews" className="mt-4">
                  <Card>
                    <CardContent className="pt-4">
                      {reviews.length === 0 ? (
                        <p className="text-sm text-muted-foreground py-8 text-center">
                          Chưa có đánh giá nào.
                        </p>
                      ) : (
                        <ScrollArea className="h-[400px] pr-4">
                          <div className="space-y-4">
                            {reviews.map((r) => (
                              <div key={r.id}>
                                <div className="flex justify-between mb-2 gap-4">
                                  <div>
                                    <p className="font-medium text-sm">
                                      {r.author}
                                    </p>
                                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                                      <Clock className="w-3 h-3" />
                                      <span>{r.createdAt}</span>
                                      <span className="mx-1">•</span>
                                      <span>{r.projectTitle}</span>
                                    </p>
                                  </div>
                                  <div className="flex flex-col items-end gap-1">
                                    {renderStars(r.rating)}
                                    <p className="text-[11px] text-muted-foreground">
                                      {r.rating.toFixed(1)} / 5.0
                                    </p>
                                  </div>
                                </div>
                                <p className="text-sm mb-2">{r.comment}</p>
                                <div className="flex flex-wrap gap-2 mb-3">
                                  {r.tags.map((t) => (
                                    <Badge
                                      key={t}
                                      variant="outline"
                                      className="text-[11px]"
                                    >
                                      {t}
                                    </Badge>
                                  ))}
                                </div>
                                <Separator className="mb-2" />
                              </div>
                            ))}
                          </div>
                        </ScrollArea>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="activity" className="mt-4">
                  <Card>
                    <CardContent className="py-8 text-center text-sm text-muted-foreground">
                      Khu vực này có thể hiển thị lịch sử dự án, job đã tham gia,
                      trạng thái ứng tuyển… sau khi kết nối backend.
                    </CardContent>
                  </Card>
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

export default ProfileStudent

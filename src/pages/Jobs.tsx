import { Helmet } from "react-helmet"
import { useNavigate } from "react-router-dom"
import { Sparkles, Search, MapPin, Briefcase } from "lucide-react"

import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import JobListings from "@/components/JobListings"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { useAuth } from "@/hooks/useAuth"
import { useToast } from "@/hooks/use-toast"

// 🔄 ĐÃ BỎ: useQuery + supabase
// import { useQuery } from "@tanstack/react-query"
// import { supabase } from "@/integrations/supabase/client"

const Jobs = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { toast } = useToast()

  // 🔄 ĐÃ BỎ HOÀN TOÀN: logic lấy profile từ Supabase + React Query
  // const { data: profile, isLoading: profileLoading } = useQuery({ ... })

  // 🔄 Đơn giản hóa: tạm thời coi như hồ sơ luôn "chưa hoàn thiện"
  // hoặc bạn có thể set true nếu muốn AI Match luôn bật khi có user
  const isProfileComplete = false

  const handleAIMatchClick = () => {
    if (!user) {
      toast({
        title: "Cần xác thực",
        description: "Vui lòng đăng nhập để sử dụng ghép việc AI",
        variant: "destructive",
      })
      navigate("/auth")
      return
    }

    if (!isProfileComplete) {
      toast({
        title: "Hoàn thiện hồ sơ",
        description: "Vui lòng điền đầy đủ hồ sơ để sử dụng ghép việc AI",
        variant: "destructive",
      })
      return
    }

    // 🔮 Sau này gắn AI thật thì xử lý ở đây
    toast({
      title: "AI Matching đang hoạt động",
      description: "Các công việc hiện đã được ghép với hồ sơ của bạn!",
    })
  }

  return (
    <>
      <Helmet>
        <title>
          Tìm Việc Làm - SkillBridge | Tìm Kiếm Việc Làm Bằng AI Cho Sinh Viên
        </title>
        <meta
          name="description"
          content="Khám phá các công việc freelance phù hợp cho sinh viên với ghép việc bằng AI. Tìm cơ hội phù hợp với kỹ năng và kinh nghiệm của bạn."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />

        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
                Tìm Công Việc Hoàn Hảo
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Ghép việc bằng AI được thiết kế đặc biệt cho sinh viên
              </p>
            </div>

            {/* 🔄 Giữ phần banner cho user chưa đăng nhập */}
            {!user && (
              <Card className="mb-8 p-6 border-primary/50 bg-gradient-primary/10">
                <div className="flex items-start gap-4">
                  <Sparkles className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">
                      Đăng ký ngay để trải nghiệm AI Matching miễn phí!
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Tạo tài khoản ngay hôm nay để được khớp việc làm tự động
                      với hồ sơ của bạn. AI sẽ giúp bạn tìm được công việc phù
                      hợp nhất chỉ trong vài giây!
                    </p>
                    <Button
                      onClick={() => navigate("/auth")}
                      variant="default"
                      className="bg-gradient-primary"
                    >
                      <Sparkles className="w-4 h-4 mr-2" />
                      Đăng ký miễn phí
                    </Button>
                  </div>
                </div>
              </Card>
            )}

            {/* 🔄 ĐÃ BỎ: phần cảnh báo profile chưa hoàn thiện dựa trên Supabase
                Nếu sau này có profile thực thì bạn có thể đem lại. */}

            <div className="bg-card rounded-2xl border border-border p-6 mb-12 shadow-elegant">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div className="md:col-span-2 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    placeholder="Tên công việc hoặc từ khóa"
                    className="pl-10"
                  />
                </div>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input placeholder="Địa điểm" className="pl-10" />
                </div>
                <Button className="bg-gradient-primary text-primary-foreground hover:opacity-90">
                  Tìm kiếm
                </Button>
                <Button
                  onClick={handleAIMatchClick}
                  variant={isProfileComplete ? "default" : "outline"}
                  className={
                    isProfileComplete
                      ? "bg-gradient-primary text-primary-foreground"
                      : ""
                  }
                  disabled={!user}
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  AI Match
                </Button>
              </div>

              <div className="flex flex-wrap gap-4 mt-4">
                <Select>
                  <SelectTrigger className="w-[180px]">
                    <Briefcase className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Loại công việc" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="freelance">Freelance</SelectItem>
                    <SelectItem value="internship">Thực tập</SelectItem>
                    <SelectItem value="part-time">Bán thời gian</SelectItem>
                  </SelectContent>
                </Select>

                <Select>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Kinh nghiệm" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="entry">Mới bắt đầu</SelectItem>
                    <SelectItem value="intermediate">Trung cấp</SelectItem>
                    <SelectItem value="advanced">Nâng cao</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <JobListings />
          </div>
        </main>

        <Footer />
      </div>
    </>
  )
}

export default Jobs

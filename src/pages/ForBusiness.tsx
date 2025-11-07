import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Zap, Shield, TrendingUp } from "lucide-react";

const ForBusiness = () => {
  return (
    <>
      <Helmet>
        <title>Dành Cho Doanh Nghiệp - SkillBridge | Tuyển Sinh Viên Tài Năng</title>
        <meta name="description" content="Kết nối với sinh viên tài năng cho nhu cầu doanh nghiệp của bạn. Ghép việc bằng AI đảm bảo bạn tìm được ứng viên phù hợp nhanh chóng." />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Navbar />
        
        <main className="pt-24 pb-16">
          <section className="container mx-auto px-4 mb-16">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
                Tuyển Sinh Viên Tài Năng Hàng Đầu
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                Tiếp cận nguồn sinh viên có kỹ năng, nhiệt huyết sẵn sàng mang ý tưởng mới mẻ đến dự án của bạn
              </p>
              <Button size="lg" className="bg-gradient-primary text-primary-foreground hover:opacity-90">
                Đăng tin tuyển dụng
              </Button>
            </div>
          </section>

          <section className="container mx-auto px-4 mb-16">
            <h2 className="text-3xl font-bold text-center mb-12">Tại Sao Tuyển Sinh Viên?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6 hover:shadow-elegant transition-all">
                <Users className="w-10 h-10 mb-4 text-primary" />
                <h3 className="font-semibold text-lg mb-2">Góc Nhìn Mới Mẻ</h3>
                <p className="text-sm text-muted-foreground">
                  Sinh viên mang đến ý tưởng đổi mới và kiến thức cập nhật
                </p>
              </Card>
              
              <Card className="p-6 hover:shadow-elegant transition-all">
                <Zap className="w-10 h-10 mb-4 text-primary" />
                <h3 className="font-semibold text-lg mb-2">Giao Việc Nhanh</h3>
                <p className="text-sm text-muted-foreground">
                  Sinh viên nhiệt huyết giao công việc chất lượng đúng hạn
                </p>
              </Card>
              
              <Card className="p-6 hover:shadow-elegant transition-all">
                <Shield className="w-10 h-10 mb-4 text-primary" />
                <h3 className="font-semibold text-lg mb-2">Kỹ Năng Được Xác Minh</h3>
                <p className="text-sm text-muted-foreground">
                  Kỹ năng được xác minh bởi AI đảm bảo độ tin cậy của ứng viên
                </p>
              </Card>
              
              <Card className="p-6 hover:shadow-elegant transition-all">
                <TrendingUp className="w-10 h-10 mb-4 text-primary" />
                <h3 className="font-semibold text-lg mb-2">Chi Phí Hiệu Quả</h3>
                <p className="text-sm text-muted-foreground">
                  Nhân tài chất lượng với mức giá freelance cạnh tranh
                </p>
              </Card>
            </div>
          </section>

          <section className="container mx-auto px-4 mb-16">
            <h2 className="text-3xl font-bold text-center mb-12">Cách Hoạt Động</h2>
            <div className="max-w-4xl mx-auto space-y-6">
              <Card className="p-6 flex items-start gap-4">
                <div className="bg-primary text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Đăng Tin Tuyển Dụng</h3>
                  <p className="text-muted-foreground">
                    Tạo tin tuyển dụng chi tiết với yêu cầu và ngân sách
                  </p>
                </div>
              </Card>
              
              <Card className="p-6 flex items-start gap-4">
                <div className="bg-primary text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">AI Ghép Ứng Viên</h3>
                  <p className="text-muted-foreground">
                    AI của chúng tôi tìm những sinh viên phù hợp nhất dựa trên kỹ năng và kinh nghiệm
                  </p>
                </div>
              </Card>
              
              <Card className="p-6 flex items-start gap-4">
                <div className="bg-primary text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Xem Xét & Tuyển Dụng</h3>
                  <p className="text-muted-foreground">
                    Xem xét hồ sơ, danh mục đầu tư và tuyển ứng viên hoàn hảo
                  </p>
                </div>
              </Card>
            </div>
          </section>

          <section className="container mx-auto px-4">
            <div className="bg-gradient-primary rounded-2xl p-8 md:p-12 text-center text-primary-foreground">
              <h2 className="text-3xl font-bold mb-4">Sẵn Sàng Bắt Đầu?</h2>
              <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
                Tham gia cùng hàng trăm doanh nghiệp đang tìm sinh viên tài năng trên SkillBridge
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary">
                  Đăng tin tuyển dụng đầu tiên
                </Button>
                <Button size="lg" variant="inverse">
                  Liên hệ bộ phận kinh doanh
                </Button>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default ForBusiness;

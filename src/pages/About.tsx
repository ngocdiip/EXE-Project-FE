import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Users, Target, Rocket, Heart } from "lucide-react";

const About = () => {
  return (
    <>
      <Helmet>
        <title>Về Chúng Tôi - SkillBridge | Trao Quyền Cho Sự Nghiệp Sinh Viên</title>
        <meta name="description" content="Tìm hiểu về sứ mệnh của SkillBridge trong việc kết nối sinh viên với các cơ hội làm việc có ý nghĩa thông qua ghép việc bằng AI." />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Navbar />
        
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
                Về SkillBridge
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Kết nối sinh viên với cơ hội thông qua sức mạnh của AI
              </p>
            </div>

            <div className="max-w-3xl mx-auto mb-16">
              <Card className="p-8 md:p-12">
                <h2 className="text-2xl font-bold mb-4">Sứ Mệnh Của Chúng Tôi</h2>
                <p className="text-muted-foreground mb-6">
                  Tại SkillBridge, chúng tôi tin rằng mỗi sinh viên đều xứng đáng có được các cơ hội làm việc có ý nghĩa 
                  phù hợp với kỹ năng và nguyện vọng của họ. Nền tảng được hỗ trợ bởi AI của chúng tôi thu hẹp khoảng cách giữa 
                  các sinh viên tài năng và doanh nghiệp đang tìm kiếm những góc nhìn mới mẻ.
                </p>
                <p className="text-muted-foreground">
                  Chúng tôi đang cách mạng hóa cách sinh viên tìm việc freelance bằng cách sử dụng các thuật toán AI tiên tiến 
                  để ghép ứng viên với các cơ hội hoàn hảo dựa trên kỹ năng, kinh nghiệm 
                  và mục tiêu nghề nghiệp của họ.
                </p>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              <Card className="p-6 text-center">
                <Users className="w-12 h-12 mb-4 mx-auto text-primary" />
                <h3 className="text-3xl font-bold mb-2">10.000+</h3>
                <p className="text-muted-foreground">Sinh viên tham gia</p>
              </Card>
              
              <Card className="p-6 text-center">
                <Rocket className="w-12 h-12 mb-4 mx-auto text-primary" />
                <h3 className="text-3xl font-bold mb-2">5.000+</h3>
                <p className="text-muted-foreground">Công việc đã đăng</p>
              </Card>
              
              <Card className="p-6 text-center">
                <Target className="w-12 h-12 mb-4 mx-auto text-primary" />
                <h3 className="text-3xl font-bold mb-2">95%</h3>
                <p className="text-muted-foreground">Độ chính xác ghép việc</p>
              </Card>
              
              <Card className="p-6 text-center">
                <Heart className="w-12 h-12 mb-4 mx-auto text-primary" />
                <h3 className="text-3xl font-bold mb-2">4.8/5</h3>
                <p className="text-muted-foreground">Đánh giá người dùng</p>
              </Card>
            </div>

            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center">Giá Trị Của Chúng Tôi</h2>
              <div className="space-y-6">
                <Card className="p-6">
                  <h3 className="font-semibold text-lg mb-2">Đổi Mới Là Ưu Tiên</h3>
                  <p className="text-muted-foreground">
                    Chúng tôi tận dụng công nghệ AI tiên tiến để tạo ra nền tảng ghép việc hiệu quả nhất
                  </p>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-semibold text-lg mb-2">Thành Công Của Sinh Viên</h3>
                  <p className="text-muted-foreground">
                    Mọi quyết định của chúng tôi đều tập trung vào việc giúp sinh viên đạt được mục tiêu nghề nghiệp
                  </p>
                </Card>
                
                <Card className="p-6">
                  <h3 className="font-semibold text-lg mb-2">Tin Cậy & Minh Bạch</h3>
                  <p className="text-muted-foreground">
                    Chúng tôi xây dựng niềm tin thông qua kỹ năng được xác minh và quy trình ghép việc minh bạch
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default About;

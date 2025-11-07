import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Features from "@/components/Features";
import { Card } from "@/components/ui/card";
import { Sparkles, Shield, Zap, Target } from "lucide-react";

const FeaturesPage = () => {
  return (
    <>
      <Helmet>
        <title>Tính Năng - SkillBridge | Nền Tảng Được Hỗ Trợ Bởi AI Cho Sinh Viên</title>
        <meta name="description" content="Khám phá các tính năng được hỗ trợ bởi AI của SkillBridge bao gồm ghép việc thông minh, xác minh kỹ năng và phân tích hồ sơ để thành công cho sinh viên." />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Navbar />
        
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
                Tính Năng Được Hỗ Trợ Bởi AI
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Công nghệ tiên tiến được thiết kế để giúp sinh viên tìm được cơ hội hoàn hảo
              </p>
            </div>

            <Features />

            <div className="mt-16">
              <h2 className="text-3xl font-bold text-center mb-12">Tại Sao Chọn SkillBridge?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="p-6 hover:shadow-elegant transition-all">
                  <Sparkles className="w-10 h-10 mb-4 text-primary" />
                  <h3 className="font-semibold text-lg mb-2">Tiếp Cận AI Trước Tiên</h3>
                  <p className="text-sm text-muted-foreground">
                    Công nghệ AI tiên tiến cho ghép việc thông minh hơn
                  </p>
                </Card>
                
                <Card className="p-6 hover:shadow-elegant transition-all">
                  <Shield className="w-10 h-10 mb-4 text-primary" />
                  <h3 className="font-semibold text-lg mb-2">Kỹ Năng Được Xác Minh</h3>
                  <p className="text-sm text-muted-foreground">
                    Xác minh kỹ năng bằng AI đảm bảo độ tin cậy
                  </p>
                </Card>
                
                <Card className="p-6 hover:shadow-elegant transition-all">
                  <Zap className="w-10 h-10 mb-4 text-primary" />
                  <h3 className="font-semibold text-lg mb-2">Ghép Việc Tức Thì</h3>
                  <p className="text-sm text-muted-foreground">
                    Được ghép với công việc trong vài giây, không phải vài ngày
                  </p>
                </Card>
                
                <Card className="p-6 hover:shadow-elegant transition-all">
                  <Target className="w-10 h-10 mb-4 text-primary" />
                  <h3 className="font-semibold text-lg mb-2">Phù Hợp Hoàn Hảo</h3>
                  <p className="text-sm text-muted-foreground">
                    AI phân tích hồ sơ của bạn để tìm công việc tối ưu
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

export default FeaturesPage;
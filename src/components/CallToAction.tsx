import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const benefits = [
  "Ghép việc bằng AI chỉ trong vài giây",
  "Đánh giá kỹ năng được xác minh",
  "Kết nối trực tiếp với nhà tuyển dụng",
  "Cơ hội làm việc linh hoạt",
];

const CallToAction = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-primary opacity-10" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <Card className="p-12 border-2 bg-card/80 backdrop-blur-sm">
            <div className="text-center space-y-6 mb-8">
              <h2 className="text-4xl lg:text-5xl font-bold">
                Sẵn Sàng Bắt Đầu{" "}
                <span className="bg-gradient-primary bg-clip-text text-transparent">
                  Hành Trình Sự Nghiệp?
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Tham gia cùng hàng nghìn sinh viên đã tìm được công việc hoàn hảo qua SkillBridge
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-gradient-primary text-primary-foreground hover:opacity-90 transition-all transform hover:scale-105">
                Tạo tài khoản miễn phí
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-2 hover:bg-secondary transition-all">
                Tìm hiểu thêm
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;

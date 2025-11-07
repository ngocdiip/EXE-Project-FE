import { Card } from "@/components/ui/card";
import { Brain, Shield, Target, Zap } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Ghép Việc Thông Minh",
    description: "AI phân tích kỹ năng, chuyên ngành, kinh nghiệm và sở thích của bạn để tìm cơ hội freelance hoàn hảo nhất.",
    gradient: "from-primary to-accent",
  },
  {
    icon: Shield,
    title: "Xác Minh Kỹ Năng",
    description: "Đánh giá kỹ năng tự động thông qua bài kiểm tra do AI chấm điểm cho code, thiết kế và viết. Xác minh năng lực của bạn một cách tự tin.",
    gradient: "from-accent to-primary",
  },
  {
    icon: Target,
    title: "Phân Tích Hồ Sơ",
    description: "Công nghệ nhận dạng hình ảnh và văn bản do AI hỗ trợ phân tích hồ sơ của bạn để thể hiện các công việc tốt nhất với nhà tuyển dụng tiềm năng.",
    gradient: "from-primary to-purple-600",
  },
  {
    icon: Zap,
    title: "Kết Quả Tức Thì",
    description: "Được ghép với các công việc phù hợp ngay lập tức. Không cần chờ đợi, không phải cuộn trang vô tận. Chỉ có những cơ hội phù hợp hoàn hảo với bạn.",
    gradient: "from-accent to-cyan-500",
  },
];

const Features = () => {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold">
            Được Hỗ Trợ Bởi{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Công Nghệ AI Tiên Tiến
            </span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Trải nghiệm tương lai của tìm kiếm việc làm với ghép việc thông minh và xác minh kỹ năng tự động
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-6 border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-card-foreground">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

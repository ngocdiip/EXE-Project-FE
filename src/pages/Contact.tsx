import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone } from "lucide-react";

const Contact = () => {
  return (
    <>
      <Helmet>
        <title>Liên Hệ - SkillBridge | Liên Lạc Với Chúng Tôi</title>
        <meta name="description" content="Có câu hỏi? Liên hệ với đội ngũ hỗ trợ SkillBridge. Chúng tôi ở đây để giúp sinh viên và doanh nghiệp kết nối thông qua nền tảng của chúng tôi." />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Navbar />
        
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
                Liên Hệ Với Chúng Tôi
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Có câu hỏi? Chúng tôi rất mong được nghe từ bạn. Gửi tin nhắn cho chúng tôi và chúng tôi sẽ trả lời sớm nhất có thể.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div className="lg:col-span-2">
                <Card className="p-8">
                  <h2 className="text-2xl font-bold mb-6">Gửi tin nhắn cho chúng tôi</h2>
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Họ</label>
                        <Input placeholder="Nguyễn" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Tên</label>
                        <Input placeholder="Văn A" />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <Input type="email" placeholder="example@email.com" />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Tiêu đề</label>
                      <Input placeholder="Chúng tôi có thể giúp gì cho bạn?" />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Tin nhắn</label>
                      <Textarea 
                        placeholder="Cho chúng tôi biết thêm về câu hỏi của bạn..." 
                        rows={6}
                      />
                    </div>
                    
                    <Button className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90">
                      Gửi tin nhắn
                    </Button>
                  </form>
                </Card>
              </div>
              
              <div className="space-y-6">
                <Card className="p-6">
                  <Mail className="w-8 h-8 mb-4 text-primary" />
                  <h3 className="font-semibold text-lg mb-2">Email</h3>
                  <p className="text-muted-foreground">support@skillbridge.com</p>
                </Card>
                
                <Card className="p-6">
                  <Phone className="w-8 h-8 mb-4 text-primary" />
                  <h3 className="font-semibold text-lg mb-2">Điện thoại</h3>
                  <p className="text-muted-foreground">+84 123 456 789</p>
                </Card>
                
                <Card className="p-6">
                  <MapPin className="w-8 h-8 mb-4 text-primary" />
                  <h3 className="font-semibold text-lg mb-2">Văn phòng</h3>
                  <p className="text-muted-foreground">
                    Quận 1, Thành phố Hồ Chí Minh<br />
                    Việt Nam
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

export default Contact;

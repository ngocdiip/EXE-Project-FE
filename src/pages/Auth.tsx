/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const authSchema = z.object({
  email: z.string().email("Email không hợp lệ").max(255),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự").max(100),
  fullName: z.string().max(100).optional(),
});

const Auth = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const { user, signUp, signIn } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const validation = authSchema.safeParse({ 
        email, 
        password, 
        fullName: isSignUp ? fullName : undefined 
      });

      if (!validation.success) {
        const firstErrorMessage =
            validation.error.issues[0]?.message ?? "Dữ liệu không hợp lệ";

        toast({
            title: "Lỗi",
            description: firstErrorMessage,
            variant: "destructive",
        });

        setIsLoading(false);
        return;
        }

      if (isSignUp) {
        const { error } = await signUp(email, password, fullName);
        
        if (error) {
          if (error.message.includes("already registered")) {
            toast({
              title: "Email đã tồn tại",
              description: "Email này đã được đăng ký. Vui lòng đăng nhập.",
              variant: "destructive",
            });
          } else {
            toast({
              title: "Lỗi đăng ký",
              description: error.message,
              variant: "destructive",
            });
          }
        } else {
          toast({
            title: "Đăng ký thành công!",
            description: "Tài khoản của bạn đã được tạo.",
          });
        }
      } else {
        const { error } = await signIn(email, password);
        
        if (error) {
          toast({
            title: "Lỗi đăng nhập",
            description: "Email hoặc mật khẩu không đúng.",
            variant: "destructive",
          });
        } else {
          toast({
            title: "Đăng nhập thành công!",
          });
        }
      }
    } catch (error) {
      toast({
        title: "Lỗi",
        description: "Đã có lỗi xảy ra. Vui lòng thử lại.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>{isSignUp ? "Đăng ký" : "Đăng nhập"} | SkillBridge</title>
        <meta name="description" content="Đăng nhập hoặc đăng ký tài khoản SkillBridge để tìm việc làm phù hợp" />
      </Helmet>
      
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-accent/5 px-4">
        <Card className="w-full max-w-md p-8 space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              {isSignUp ? "Tạo tài khoản" : "Đăng nhập"}
            </h1>
            <p className="text-muted-foreground">
              {isSignUp 
                ? "Bắt đầu hành trình tìm việc của bạn" 
                : "Chào mừng bạn trở lại!"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div className="space-y-2">
                <label htmlFor="fullName" className="text-sm font-medium">
                  Họ và tên
                </label>
                <Input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Nguyễn Văn A"
                  required={isSignUp}
                  maxLength={100}
                />
              </div>
            )}

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                required
                maxLength={255}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium">
                Mật khẩu
              </label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                minLength={6}
                maxLength={100}
              />
            </div>

            <Button 
              type="submit" 
              className="w-full"
              disabled={isLoading}
            >
              {isLoading 
                ? "Đang xử lý..." 
                : isSignUp ? "Đăng ký" : "Đăng nhập"}
            </Button>
          </form>

          <div className="text-center">
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-sm text-primary hover:underline"
            >
              {isSignUp 
                ? "Đã có tài khoản? Đăng nhập" 
                : "Chưa có tài khoản? Đăng ký"}
            </button>
          </div>
        </Card>
      </div>
    </>
  );
};

export default Auth;
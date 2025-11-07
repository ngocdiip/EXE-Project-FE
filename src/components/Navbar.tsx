import { useState } from "react";
import { Menu, X, LogOut } from "lucide-react";
import { Button } from "./ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (error) {
      toast({
        title: "Lỗi",
        description: "Không thể đăng xuất",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Đã đăng xuất",
      });
      navigate("/");
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary" />
            <span className="text-xl font-bold">SkillBridge</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <Link to="/jobs" className="text-sm hover:text-primary transition-colors">
              Việc làm
            </Link>
            <Link to="/features" className="text-sm hover:text-primary transition-colors">
              Tính năng
            </Link>
            <Link to="/about" className="text-sm hover:text-primary transition-colors">
              Về chúng tôi
            </Link>
            <Link to="/for-business" className="text-sm hover:text-primary transition-colors">
              Dành cho doanh nghiệp
            </Link>
            <Link to="/contact" className="text-sm hover:text-primary transition-colors">
              Liên hệ
            </Link>
          </div>
          
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <>
                <span className="text-sm text-muted-foreground">
                  {user.email}
                </span>
                <Button variant="ghost" onClick={handleSignOut}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Đăng xuất
                </Button>
              </>
            ) : (
              <>
                <Link to="/auth">
                  <Button variant="ghost">Đăng nhập</Button>
                </Link>
                <Link to="/auth">
                  <Button>Đăng ký</Button>
                </Link>
              </>
            )}
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link to="/jobs" className="block py-2 hover:text-primary transition-colors">
              Việc làm
            </Link>
            <Link to="/features" className="block py-2 hover:text-primary transition-colors">
              Tính năng
            </Link>
            <Link to="/about" className="block py-2 hover:text-primary transition-colors">
              Về chúng tôi
            </Link>
            <Link to="/for-business" className="block py-2 hover:text-primary transition-colors">
              Dành cho doanh nghiệp
            </Link>
            <Link to="/contact" className="block py-2 hover:text-primary transition-colors">
              Liên hệ
            </Link>
            <div className="pt-4 flex flex-col gap-2">
              {user ? (
                <>
                  <span className="text-sm text-muted-foreground text-center py-2">
                    {user.email}
                  </span>
                  <Button variant="ghost" onClick={handleSignOut} className="w-full">
                    <LogOut className="w-4 h-4 mr-2" />
                    Đăng xuất
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/auth">
                    <Button variant="ghost" className="w-full">Đăng nhập</Button>
                  </Link>
                  <Link to="/auth">
                    <Button className="w-full">Đăng ký</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
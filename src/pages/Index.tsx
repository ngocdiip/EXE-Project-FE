import { Helmet } from "react-helmet";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import JobListings from "@/components/JobListings";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

const Index = () => {
  
  return (
    <>
      <Helmet>
        <title>SkillBridge - Ghép Việc Bằng AI Cho Sinh Viên</title>
        <meta 
          name="description" 
          content="Tìm việc làm freelance phù hợp với kỹ năng của bạn. SkillBridge sử dụng AI để kết nối sinh viên với các dự án tốt nhất." 
        />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Navbar />
        <Hero />
        <Features />
        <JobListings />
        <CallToAction />
        <Footer />
      </div>
    </>
  );
};

export default Index;
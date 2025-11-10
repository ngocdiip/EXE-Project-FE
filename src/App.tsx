import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Index from "./pages/Index";
import Jobs from "./pages/Jobs";
import FeaturesPage from "./pages/FeaturesPage";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ForBusiness from "./pages/ForBusiness";
import Auth from "./pages/Auth";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import NotFound from "./pages/NotFound";
import ProfileStudent from "@/pages/ProfileStudent"
import ProfileBusiness from "@/pages/ProfileBusiness"
import AIMatch from "@/pages/AIMatch";
import JobDetailPage from "./pages/JobDetail";


const App = () => (
  
  <TooltipProvider>
    {/* 2 hệ thống toast */}
    <Toaster />
    <Sonner />

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetailPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/for-business" element={<ForBusiness />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="/profile/student" element={<ProfileStudent />} />
        <Route path="/profile/business" element={<ProfileBusiness />} />
        <Route path="/ai-match" element={<AIMatch />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </TooltipProvider>
  
);

export default App;

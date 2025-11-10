import { Helmet } from "react-helmet";
import { useParams, useNavigate } from "react-router-dom";
import { MapPin, Briefcase, Clock, ArrowLeft, Sparkles } from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

type ExperienceLevel = "entry" | "mid" | "senior";

interface JobDetail {
  id: string;
  title: string;
  company: string;
  location: string;
  experience: ExperienceLevel;
  salaryRange?: string;
  postedAt: string;
  tags: string[];
  shortDescription: string;
  fullDescription: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
}

// Mock data giống AI Match (id phải trùng!)
const JOBS: JobDetail[] = [
  {
    id: "1",
    title: "Frontend React Developer (Freelance)",
    company: "Công ty Công nghệ ABC",
    location: "TP. Hồ Chí Minh • Hybrid",
    experience: "entry",
    salaryRange: "5 – 8 triệu / dự án",
    postedAt: "2 ngày trước",
    tags: ["React", "TypeScript", "Tailwind", "UI/UX"],
    shortDescription:
      "Xây dựng giao diện dashboard cho nền tảng quản lý học tập. Yêu cầu biết React + Tailwind.",
    fullDescription:
      "Bạn sẽ tham gia xây dựng giao diện dashboard cho một nền tảng quản lý học tập, tập trung vào trải nghiệm người dùng trên desktop và mobile. Dự án phù hợp với sinh viên có kiến thức React cơ bản và muốn làm việc với thiết kế thực tế.",
    responsibilities: [
      "Phát triển các component React dựa trên Figma design",
      "Tối ưu giao diện cho cả desktop và mobile",
      "Phối hợp với backend để kết nối API",
      "Tham gia trao đổi ý tưởng với team sản phẩm",
    ],
    requirements: [
      "Có kiến thức vững về HTML, CSS, JavaScript",
      "Đã từng làm project với React (tự học hoặc trên lớp)",
      "Biết dùng Tailwind CSS là một lợi thế lớn",
      "Có thể dành tối thiểu 10–15 giờ/tuần cho dự án",
    ],
    benefits: [
      "Lương theo dự án, thanh toán rõ ràng",
      "Feedback code từ developer kinh nghiệm hơn",
      "Cơ hội hợp tác lâu dài nếu làm tốt",
    ],
  },
  {
    id: "2",
    title: "Freelance Web Developer cho nền tảng E-Learning",
    company: "Startup EdTech XYZ",
    location: "Remote",
    experience: "entry",
    salaryRange: "6 – 10 triệu / dự án",
    postedAt: "5 ngày trước",
    tags: ["Next.js", "REST API", "Teamwork"],
    shortDescription:
      "Tham gia phát triển tính năng mới cho nền tảng học online, review code bởi senior.",
    fullDescription:
      "Tham gia team nhỏ xây dựng nền tảng E-Learning, tập trung vào tính năng học tập tương tác và quản lý khoá học. Phù hợp với sinh viên muốn trải nghiệm môi trường startup.",
    responsibilities: [
      "Implement các trang và chức năng mới bằng Next.js",
      "Kết nối và xử lý dữ liệu từ REST API",
      "Fix bug và tối ưu hiệu năng trang",
    ],
    requirements: [
      "Hiểu cơ bản về React/Next.js",
      "Biết gọi API bằng fetch/axios",
      "Có tinh thần tự học và chủ động",
    ],
    benefits: [
      "Thời gian làm việc linh hoạt (remote)",
      "Được mentor bởi senior developer",
      "Có thể chuyển thành intern nếu hợp tác tốt",
    ],
  },
  {
    id: "3",
    title: "Freelance UI/UX Designer",
    company: "Studio Thiết kế Mặt Trời",
    location: "Hà Nội • Onsite 2 buổi/tuần",
    experience: "mid",
    salaryRange: "120k – 150k / giờ",
    postedAt: "1 tuần trước",
    tags: ["Figma", "Prototype", "Design System"],
    shortDescription:
      "Thiết kế giao diện landing page, tối ưu trải nghiệm người dùng cho các dự án marketing.",
    fullDescription:
      "Thiết kế giao diện cho các landing page marketing, tập trung vào trải nghiệm người dùng, tính thẩm mỹ và khả năng chuyển đổi.",
    responsibilities: [
      "Thiết kế layout, lựa chọn màu sắc, typography",
      "Tạo prototype tương tác trong Figma",
      "Làm việc với client để chỉnh sửa theo feedback",
    ],
    requirements: [
      "Đã có portfolio UI/UX (cá nhân hoặc dự án học tập)",
      "Thành thạo Figma",
      "Hiểu cơ bản về UX và flow người dùng",
    ],
    benefits: [
      "Làm việc trong môi trường sáng tạo",
      "Được hướng dẫn bởi designer có kinh nghiệm",
      "Cơ hội build portfolio đẹp cho tương lai",
    ],
  },
];

const JobDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const job = JOBS.find((j) => j.id === id);

  if (!job) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 pt-24 pb-12 flex items-center justify-center">
          <Card>
            <CardContent className="p-6 text-center">
              <p className="font-semibold mb-2">Không tìm thấy công việc</p>
              <p className="text-sm text-muted-foreground mb-4">
                Có thể job này đã bị xoá hoặc đường dẫn không đúng.
              </p>
              <Button onClick={() => navigate("/jobs")}>Quay lại trang việc làm</Button>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{job.title} | SkillBridge</title>
        <meta
          name="description"
          content={job.shortDescription}
        />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 pt-24 pb-12">
          <Button
            variant="outline"
            className="mb-4 flex items-center gap-2"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Cột chính */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl mb-1">{job.title}</CardTitle>
                  <CardDescription className="space-y-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-semibold">{job.company}</span>
                      <Badge variant="outline" className="flex items-center gap-1">
                        <Briefcase className="w-3 h-3" />
                        Freelance
                      </Badge>
                      <Badge variant="outline">
                        {job.experience === "entry"
                          ? "Mới bắt đầu"
                          : job.experience === "mid"
                          ? "Trung cấp"
                          : "Nâng cao"}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {job.postedAt}
                      </span>
                      {job.salaryRange && (
                        <span className="font-medium">Lương: {job.salaryRange}</span>
                      )}
                    </div>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{job.fullDescription}</p>

                  <Separator />

                  <div className="space-y-2">
                    <h3 className="font-semibold">Trách nhiệm chính</h3>
                    <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground">
                      {job.responsibilities.map((r, idx) => (
                        <li key={idx}>{r}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-semibold">Yêu cầu</h3>
                    <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground">
                      {job.requirements.map((r, idx) => (
                        <li key={idx}>{r}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-semibold">Quyền lợi</h3>
                    <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground">
                      {job.benefits.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  </div>

                  <Separator />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                      {job.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-[11px]">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <Button className="bg-gradient-primary text-primary-foreground">
                      <Sparkles className="w-4 h-4 mr-1" />
                      Ứng tuyển job này
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Cột phụ – info tóm tắt */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Thông tin nhanh</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Hình thức</span>
                    <span className="font-medium">Freelance</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Mức độ kinh nghiệm</span>
                    <span className="font-medium">
                      {job.experience === "entry"
                        ? "Mới bắt đầu"
                        : job.experience === "mid"
                        ? "Trung cấp"
                        : "Nâng cao"}
                    </span>
                  </div>
                  {job.salaryRange && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Mức lương</span>
                      <span className="font-medium">{job.salaryRange}</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default JobDetailPage;

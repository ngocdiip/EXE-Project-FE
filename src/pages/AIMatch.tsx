import { useMemo, useState } from "react";
import { Helmet } from "react-helmet";
import {
  Sparkles,
  Filter,
  ArrowUpDown,
  MapPin,
  Briefcase,
  Clock,
  TrendingUp,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useNavigate } from "react-router-dom"; // 👈 THÊM DÒNG NÀY


type JobType = "freelance" | "internship" | "part-time";
type ExperienceLevel = "entry" | "mid" | "senior";

interface JobRecommendation {
  id: string;
  title: string;
  company: string;
  location: string;
  type: JobType;
  experience: ExperienceLevel;
  matchScore: number; // 0–100
  salaryRange?: string;
  postedAt: string;
  tags: string[];
  shortDescription: string;
}

const mockRecommendations: JobRecommendation[] = [
  {
    id: "1",
    title: "Frontend React Developer (Student-Friendly)",
    company: "Công ty Công nghệ ABC",
    location: "TP. Hồ Chí Minh • Hybrid",
    type: "freelance",
    experience: "entry",
    matchScore: 94,
    salaryRange: "5 – 8 triệu / dự án",
    postedAt: "2 ngày trước",
    tags: ["React", "TypeScript", "Tailwind", "UI/UX"],
    shortDescription:
      "Xây dựng giao diện dashboard cho nền tảng quản lý học tập. Yêu cầu biết React + Tailwind.",
  },
  {
    id: "2",
    title: "Thực tập sinh Web Developer",
    company: "Startup EdTech XYZ",
    location: "Remote",
    type: "internship",
    experience: "entry",
    matchScore: 88,
    salaryRange: "Hỗ trợ 3 – 4 triệu / tháng",
    postedAt: "5 ngày trước",
    tags: ["Next.js", "REST API", "Teamwork"],
    shortDescription:
      "Tham gia phát triển tính năng mới cho nền tảng học online, review code bởi senior.",
  },
  {
    id: "3",
    title: "Part-time UI/UX Designer",
    company: "Studio Thiết kế Mặt Trời",
    location: "Hà Nội • Onsite 2 buổi/tuần",
    type: "part-time",
    experience: "mid",
    matchScore: 76,
    salaryRange: "120k – 150k / giờ",
    postedAt: "1 tuần trước",
    tags: ["Figma", "Prototype", "Design System"],
    shortDescription:
      "Thiết kế giao diện landing page, tối ưu trải nghiệm người dùng cho các dự án marketing.",
  },
];

type SortOption = "score-desc" | "score-asc" | "newest";

const AIMatch = () => {
  const [minScore, setMinScore] = useState<number>(70);
  const [sortBy, setSortBy] = useState<SortOption>("score-desc");
  const [jobTypeFilter, setJobTypeFilter] = useState<JobType | "all">("all");
  const navigate = useNavigate();

  const filteredJobs = useMemo(() => {
    let list = [...mockRecommendations];

    // Lọc theo điểm phù hợp tối thiểu
    list = list.filter((job) => job.matchScore >= minScore);

    // Lọc theo loại công việc
    if (jobTypeFilter !== "all") {
      list = list.filter((job) => job.type === jobTypeFilter);
    }

    // Sắp xếp
    if (sortBy === "score-desc") {
      list.sort((a, b) => b.matchScore - a.matchScore);
    } else if (sortBy === "score-asc") {
      list.sort((a, b) => a.matchScore - b.matchScore);
    } else if (sortBy === "newest") {
      list = list.reverse();
    }

    return list;
  }, [minScore, sortBy, jobTypeFilter]);

  return (
    <>
      <Helmet>
        <title>AI Matching - Gợi ý việc làm | SkillBridge</title>
        <meta
          name="description"
          content="Trang gợi ý việc làm bằng AI cho sinh viên và doanh nghiệp, với điểm phù hợp và nhận diện kỹ năng."
        />
      </Helmet>

      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />

        <main className="container mx-auto px-4 pt-24 pb-12 flex-1">
          {/* Header */}
          <section className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
                  Gợi ý việc làm bằng AI
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  Dựa trên kỹ năng, chuyên ngành và lịch sử hoạt động của bạn, AI đề xuất
                  những công việc có mức độ phù hợp cao nhất.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="flex items-center gap-1">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span>AI Matching active</span>
                </Badge>
                <Badge variant="outline" className="flex items-center gap-1">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  <span>Cập nhật theo thời gian thực (demo)</span>
                </Badge>
              </div>
            </div>
          </section>

          {/* Bộ lọc */}
          <section className="mb-6">
            <Card>
              <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Filter className="w-5 h-5 text-primary" />
                    Bộ lọc AI Matching
                  </CardTitle>
                  <CardDescription>
                    Điều chỉnh ngưỡng điểm phù hợp, loại công việc và cách sắp xếp.
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Min score slider */}
                  <div>
                    <p className="text-sm font-medium mb-1">
                      Độ phù hợp tối thiểu: <span className="font-bold">{minScore}%</span>
                    </p>
                    <Slider
                      value={[minScore]}
                      min={50}
                      max={100}
                      step={1}
                      onValueChange={(v) => setMinScore(v[0] ?? 50)}
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Kéo sang phải để chỉ xem các job “siêu phù hợp”.
                    </p>
                  </div>

                  {/* Job type filter */}
                  <div>
                    <p className="text-sm font-medium mb-1">Loại công việc</p>
                    <Select
                      value={jobTypeFilter}
                      onValueChange={(val) => setJobTypeFilter(val as JobType | "all")}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Tất cả loại công việc" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tất cả</SelectItem>
                        <SelectItem value="freelance">Freelance</SelectItem>
                        <SelectItem value="internship">Thực tập</SelectItem>
                        <SelectItem value="part-time">Bán thời gian</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Sort by */}
                  <div>
                    <p className="text-sm font-medium mb-1 flex items-center gap-1">
                      <ArrowUpDown className="w-4 h-4" />
                      Sắp xếp theo
                    </p>
                    <Select
                      value={sortBy}
                      onValueChange={(val) => setSortBy(val as SortOption)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sắp xếp" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="score-desc">
                          Độ phù hợp: Cao → Thấp
                        </SelectItem>
                        <SelectItem value="score-asc">
                          Độ phù hợp: Thấp → Cao
                        </SelectItem>
                        <SelectItem value="newest">Mới đăng</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Danh sách job gợi ý */}
          <section>
            {filteredJobs.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center text-muted-foreground">
                  Không có công việc nào đạt mức độ phù hợp hiện tại.
                  <br />
                  Hãy thử giảm ngưỡng điểm hoặc mở rộng loại công việc.
                </CardContent>
              </Card>
            ) : (
              <ScrollArea className="h-[600px] pr-2">
                <div className="space-y-4">
                  {filteredJobs.map((job) => (
                    <Card key={job.id} className="border-border hover:shadow-elegant transition-shadow">
                      <CardHeader className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="space-y-1">
                          <CardTitle className="flex flex-wrap items-center gap-2">
                            {job.title}
                            <Badge variant="outline" className="flex items-center gap-1 text-xs">
                              <Briefcase className="w-3 h-3" />
                              {job.type === "freelance"
                                ? "Freelance"
                                : job.type === "internship"
                                ? "Thực tập"
                                : "Bán thời gian"}
                            </Badge>
                          </CardTitle>
                          <CardDescription className="flex flex-wrap items-center gap-3">
                            <span className="flex items-center gap-1 text-sm">
                              <MapPin className="w-4 h-4" />
                              {job.location}
                            </span>
                            <span className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="w-3 h-3" />
                              {job.postedAt}
                            </span>
                            {job.salaryRange && (
                              <span className="text-xs font-medium">
                                Lương: {job.salaryRange}
                              </span>
                            )}
                          </CardDescription>
                        </div>

                        {/* Match score */}
                        <div className="w-full md:w-48 space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-muted-foreground">Độ phù hợp</span>
                            <span className="font-semibold">{job.matchScore}%</span>
                          </div>
                          <Progress value={job.matchScore} className="h-2" />
                          <p className="text-[11px] text-muted-foreground">
                            Dựa trên kỹ năng, kinh nghiệm và lĩnh vực quan tâm.
                          </p>
                        </div>
                      </CardHeader>

                      <CardContent className="space-y-3">
                        <p className="text-sm text-muted-foreground">
                          {job.shortDescription}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {job.tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="text-[11px]">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <Separator className="my-3" />

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <p className="text-xs text-muted-foreground">
                            * Đây là gợi ý demo. Sau khi kết nối backend, AI sẽ dùng hồ sơ thực
                            của bạn để tính toán độ phù hợp.
                          </p>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => navigate(`/jobs/${job.id}`)}
                            >
                              Xem chi tiết
                            </Button>
                            <Button size="sm" className="bg-gradient-primary text-primary-foreground">
                              Ứng tuyển ngay
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            )}
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default AIMatch;

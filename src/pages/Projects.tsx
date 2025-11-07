import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Project {
  id: string;
  title: string;
  description: string;
  status: string;
  start_date: string;
  end_date: string | null;
  budget: number | null;
  student_id: string;
  company_id: string;
  profiles?: { full_name: string; avatar_url: string | null };
  companies?: { name: string; logo_url: string | null };
  project_milestones?: { status: string }[];
}

const Projects = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading) {
      fetchProjects();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authLoading]);

  const fetchProjects = () => {
    try {
      // 🔄 Thay vì gọi Supabase, ta mock dữ liệu local
      const now = new Date().toISOString();
      const mockStudentId = user?.id ?? "student-1";

      const mockProjects: Project[] = [
        {
          id: "p1",
          title: "Website giới thiệu công ty",
          description: "Xây dựng website giới thiệu công ty bằng React + Tailwind.",
          status: "in_progress",
          start_date: now,
          end_date: null,
          budget: 8000000,
          student_id: mockStudentId,
          company_id: "company-1",
          profiles: {
            full_name: "Sinh viên demo",
            avatar_url: null,
          },
          companies: {
            name: "Công ty ABC",
            logo_url: null,
          },
          project_milestones: [
            { status: "completed" },
            { status: "in_progress" },
            { status: "in_progress" },
          ],
        },
        {
          id: "p2",
          title: "Thiết kế landing page tuyển dụng",
          description: "Thiết kế giao diện landing page thu hút ứng viên.",
          status: "completed",
          start_date: now,
          end_date: now,
          budget: 3000000,
          student_id: mockStudentId,
          company_id: "company-2",
          profiles: {
            full_name: "Sinh viên demo",
            avatar_url: null,
          },
          companies: {
            name: "Công ty XYZ",
            logo_url: null,
          },
          project_milestones: [
            { status: "completed" },
            { status: "completed" },
          ],
        },
      ];

      setProjects(mockProjects);
    } catch (error) {
      console.error("Error fetching projects (mock):", error);
      toast({
        title: "Lỗi",
        description: "Không thể tải danh sách dự án",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      in_progress: { label: "Đang thực hiện", variant: "default" as const },
      completed: { label: "Hoàn thành", variant: "secondary" as const },
      cancelled: { label: "Đã hủy", variant: "destructive" as const },
      on_hold: { label: "Tạm dừng", variant: "outline" as const },
    };
    return (
      statusMap[status as keyof typeof statusMap] || {
        label: status,
        variant: "outline" as const,
      }
    );
  };

  const calculateProgress = (milestones: { status: string }[] | undefined) => {
    if (!milestones || milestones.length === 0) return 0;
    const completed = milestones.filter((m) => m.status === "completed").length;
    return Math.round((completed / milestones.length) * 100);
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 pt-24 pb-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Dự án của tôi</h1>
          <p className="text-muted-foreground">
            Theo dõi tiến độ và quản lý các dự án freelance
          </p>
        </div>

        {projects.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center">
              <p className="text-muted-foreground">
                Chưa có dự án nào. Hãy apply các công việc để bắt đầu!
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => {
              const status = getStatusBadge(project.status);
              const progress = calculateProgress(project.project_milestones);
              const partner =
                project.student_id === user?.id
                  ? project.companies
                  : project.profiles;

              return (
                <Card
                  key={project.id}
                  className="cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => navigate(`/projects/${project.id}`)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <CardTitle className="text-xl">
                        {project.title}
                      </CardTitle>
                      <Badge variant={status.variant}>{status.label}</Badge>
                    </div>
                    <CardDescription className="line-clamp-2">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-muted-foreground">
                            Tiến độ
                          </span>
                          <span className="font-semibold">{progress}%</span>
                        </div>
                        <Progress value={progress} />
                      </div>

                      {partner && (
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-muted-foreground">
                            {project.student_id === user?.id
                              ? "Doanh nghiệp:"
                              : "Sinh viên:"}
                          </span>
                          <span className="font-medium">
                            {"name" in partner
                              ? partner.name
                              : partner.full_name}
                          </span>
                        </div>
                      )}

                      {project.budget && (
                        <div className="text-sm">
                          <span className="text-muted-foreground">
                            Ngân sách:{" "}
                          </span>
                          <span className="font-semibold">
                            {project.budget.toLocaleString()} VNĐ
                          </span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Projects;

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Loader2,
  CheckCircle2,
  Circle,
  Clock,
  Send,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { vi } from "date-fns/locale";

interface Milestone {
  id: string;
  title: string;
  description: string;
  status: string;
  due_date: string | null;
  completed_at: string | null;
  order_index: number;
}

interface Update {
  id: string;
  message: string;
  created_at: string;
  user_id: string;
  profiles?: { full_name: string; avatar_url: string | null };
}

interface ProjectDetails {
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
}

const ProjectDetail = () => {
  const { id } = useParams();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [project, setProject] = useState<ProjectDetails | null>(null);
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [updates, setUpdates] = useState<Update[]>([]);
  const [newUpdate, setNewUpdate] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  // 🔄 Thay vì gọi Supabase, ta dùng dữ liệu giả (mock)
  useEffect(() => {
    if (authLoading) return;
    if (!id) {
      setLoading(false);
      return;
    }

    // Mock project
    const mockProject: ProjectDetails = {
      id,
      title: "Dự án demo",
      description:
        "Đây là dự án ví dụ khi chưa kết nối cơ sở dữ liệu thực tế.",
      status: "in_progress",
      start_date: new Date().toISOString(),
      end_date: null,
      budget: 5000000,
      student_id: user?.id ?? "student-1",
      company_id: "company-1",
      profiles: {
        full_name: "Sinh viên demo",
        avatar_url: null,
      },
      companies: {
        name: "Công ty demo",
        logo_url: null,
      },
    };

    // Mock milestones
    const mockMilestones: Milestone[] = [
      {
        id: "m1",
        title: "Phân tích yêu cầu",
        description: "Tìm hiểu yêu cầu và viết tài liệu phân tích.",
        status: "completed",
        due_date: null,
        completed_at: new Date().toISOString(),
        order_index: 1,
      },
      {
        id: "m2",
        title: "Thiết kế giao diện",
        description: "Thiết kế UI bằng Figma/React.",
        status: "in_progress",
        due_date: new Date().toISOString(),
        completed_at: null,
        order_index: 2,
      },
    ];

    setProject(mockProject);
    setMilestones(mockMilestones);
    setUpdates([]);
    setLoading(false);
  }, [authLoading, id, user]);

  const handleSendUpdate = async () => {
    if (!newUpdate.trim() || !user || !project) return;

    setSending(true);
    try {
      const newItem: Update = {
        id: Date.now().toString(),
        message: newUpdate.trim(),
        created_at: new Date().toISOString(),
        user_id: user.id,
        profiles: {
          full_name: user.email ?? "Bạn",
          avatar_url: null,
        },
      };

      // Cập nhật local state thay vì gọi DB
      setUpdates((prev) => [newItem, ...prev]);
      setNewUpdate("");

      toast({
        title: "Thành công",
        description: "Đã gửi cập nhật (local, chưa lưu DB).",
      });
    } catch (error) {
      console.error("Error sending update:", error);
      toast({
        title: "Lỗi",
        description: "Không thể gửi cập nhật",
        variant: "destructive",
      });
    } finally {
      setSending(false);
    }
  };

  const toggleMilestoneStatus = (milestoneId: string, currentStatus: string) => {
    const newStatus = currentStatus === "completed" ? "in_progress" : "completed";

    setMilestones((prev) =>
      prev.map((m) =>
        m.id === milestoneId
          ? {
              ...m,
              status: newStatus,
              completed_at:
                newStatus === "completed"
                  ? new Date().toISOString()
                  : null,
            }
          : m
      )
    );

    toast({
      title: "Thành công",
      description: "Đã cập nhật trạng thái cột mốc (local).",
    });
  };

  const getMilestoneIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      case "in_progress":
        return <Clock className="h-5 w-5 text-blue-500" />;
      default:
        return <Circle className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const calculateProgress = () => {
    if (milestones.length === 0) return 0;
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

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Không tìm thấy dự án</p>
      </div>
    );
  }

  const progress = calculateProgress();
  const isStudent = project.student_id === user?.id;
  const partner = isStudent ? project.companies : project.profiles;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 pt-24 pb-8">
        <Button
          variant="outline"
          onClick={() => navigate("/projects")}
          className="mb-6"
        >
          ← Quay lại danh sách
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-3xl mb-2">
                      {project.title}
                    </CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </div>
                  <Badge>{project.status}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="font-semibold">
                        Tiến độ hoàn thành
                      </span>
                      <span className="font-bold text-lg">{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-3" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Ngày bắt đầu
                      </p>
                      <p className="font-semibold">
                        {format(
                          new Date(project.start_date),
                          "dd/MM/yyyy",
                          { locale: vi }
                        )}
                      </p>
                    </div>
                    {project.end_date && (
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Ngày kết thúc
                        </p>
                          <p className="font-semibold">
                          {format(
                            new Date(project.end_date),
                            "dd/MM/yyyy",
                            { locale: vi }
                          )}
                        </p>
                      </div>
                    )}
                    {project.budget && (
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Ngân sách
                        </p>
                        <p className="font-semibold">
                          {project.budget.toLocaleString()} VNĐ
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Tabs defaultValue="milestones">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="milestones">Cột mốc</TabsTrigger>
                <TabsTrigger value="updates">Cập nhật</TabsTrigger>
              </TabsList>

              <TabsContent value="milestones" className="space-y-4">
                {milestones.length === 0 ? (
                  <Card>
                    <CardContent className="py-8 text-center">
                      <p className="text-muted-foreground">
                        Chưa có cột mốc nào
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  milestones.map((milestone) => (
                    <Card key={milestone.id}>
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-4">
                          <button
                            onClick={() =>
                              toggleMilestoneStatus(
                                milestone.id,
                                milestone.status
                              )
                            }
                            className="mt-1"
                          >
                            {getMilestoneIcon(milestone.status)}
                          </button>
                          <div className="flex-1">
                            <h3 className="font-semibold mb-1">
                              {milestone.title}
                            </h3>
                            <p className="text-sm text-muted-foreground mb-2">
                              {milestone.description}
                            </p>
                            {milestone.due_date && (
                              <p className="text-xs text-muted-foreground">
                                Hạn:{" "}
                                {format(
                                  new Date(milestone.due_date),
                                  "dd/MM/yyyy",
                                  { locale: vi }
                                )}
                              </p>
                            )}
                            {milestone.completed_at && (
                              <p className="text-xs text-green-600">
                                Hoàn thành:{" "}
                                {format(
                                  new Date(milestone.completed_at),
                                  "dd/MM/yyyy HH:mm",
                                  { locale: vi }
                                )}
                              </p>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </TabsContent>

              <TabsContent value="updates" className="space-y-4">
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex gap-2">
                      <Textarea
                        placeholder="Viết cập nhật mới..."
                        value={newUpdate}
                        onChange={(e) => setNewUpdate(e.target.value)}
                        rows={3}
                      />
                      <Button
                        onClick={handleSendUpdate}
                        disabled={!newUpdate.trim() || sending}
                        size="icon"
                      >
                        {sending ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Send className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {updates.length === 0 ? (
                  <Card>
                    <CardContent className="py-8 text-center">
                      <p className="text-muted-foreground">
                        Chưa có cập nhật nào
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  updates.map((update) => (
                    <Card key={update.id}>
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="font-semibold text-sm">
                                {update.profiles?.full_name || "Người dùng"}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {format(
                                  new Date(update.created_at),
                                  "dd/MM/yyyy HH:mm",
                                  { locale: vi }
                                )}
                              </span>
                            </div>
                            <p className="text-sm whitespace-pre-wrap">
                              {update.message}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </TabsContent>
            </Tabs>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Thông tin đối tác</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    {isStudent ? "Doanh nghiệp" : "Sinh viên"}
                  </p>
                  <p className="font-semibold">
                    {"name" in partner
                      ? partner.name
                      : partner?.full_name || "N/A"}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProjectDetail;

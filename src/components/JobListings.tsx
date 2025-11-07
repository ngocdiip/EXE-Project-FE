import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Briefcase, Clock, DollarSign, MapPin } from "lucide-react";

const jobs = [
  {
    title: "Lập Trình Viên Frontend",
    company: "TechStart Inc.",
    location: "Từ xa",
    type: "Bán thời gian",
    salary: "500k-800k/giờ",
    skills: ["React", "TypeScript", "Tailwind"],
    match: 95,
  },
  {
    title: "Thiết Kế UI/UX",
    company: "Creative Studio",
    location: "Lai",
    type: "Freelance",
    salary: "600k-1tr/giờ",
    skills: ["Figma", "Adobe XD", "Prototyping"],
    match: 88,
  },
  {
    title: "Biên Tập Viên Nội Dung",
    company: "Digital Agency",
    location: "Từ xa",
    type: "Bán thời gian",
    salary: "400k-700k/giờ",
    skills: ["SEO", "Copywriting", "Research"],
    match: 92,
  },
  {
    title: "Phân Tích Dữ Liệu",
    company: "Analytics Co.",
    location: "Tại văn phòng",
    type: "Thực tập",
    salary: "350k-550k/giờ",
    skills: ["Python", "SQL", "Excel"],
    match: 85,
  },
];

const JobListings = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold">
            Cơ Hội{" "}
            <span className="bg-gradient-accent bg-clip-text text-transparent">
              Phù Hợp Nhất
            </span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Các công việc được tuyển chọn đặc biệt dành cho bạn dựa trên kỹ năng và sở thích của bạn
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {jobs.map((job, index) => (
            <Card 
              key={index}
              className="p-6 border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-xl group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {job.title}
                  </h3>
                  <p className="text-muted-foreground font-medium">{job.company}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                   <Badge 
                    className={`${
                      job.match >= 90 
                        ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300" 
                        : "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
                    }`}
                  >
                    Khớp {job.match}%
                  </Badge>
                </div>
              </div>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{job.location}</span>
                  <span className="mx-2">•</span>
                  <Clock className="w-4 h-4" />
                  <span>{job.type}</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <DollarSign className="w-4 h-4" />
                  <span>{job.salary}</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {job.skills.map((skill, i) => (
                  <Badge key={i} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
              
              <Button className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90 transition-all group-hover:scale-105">
                <Briefcase className="w-4 h-4 mr-2" />
                Ứng tuyển ngay
              </Button>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="border-2 hover:bg-secondary transition-all">
            Xem tất cả việc làm
          </Button>
        </div>
      </div>
    </section>
  );
};

export default JobListings;
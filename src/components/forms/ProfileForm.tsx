import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'
import { StudentProfile } from '@/types/student'
import { Camera, Plus, X } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

interface ProfileFormProps {
  profile: StudentProfile
  onSave: (data: Partial<StudentProfile>) => Promise<void>
}

const AVAILABLE_SKILLS = [
  'React',
  'Vue',
  'Angular',
  'Node.js',
  'TypeScript',
  'JavaScript',
  'Python',
  'Java',
  'C#',
  'PHP',
  'Ruby',
  'Go',
  'HTML/CSS',
  'Tailwind CSS',
  'Bootstrap',
  'Material UI',
  'MongoDB',
  'PostgreSQL',
  'MySQL',
  'Redis',
  'Docker',
  'Kubernetes',
  'AWS',
  'Azure',
  'GCP',
  'Git',
  'CI/CD',
  'Figma',
  'Photoshop',
  'UI/UX',
]

const ProfileForm = ({ profile, onSave }: ProfileFormProps) => {
  const { register, handleSubmit, setValue, watch } = useForm({
    defaultValues: {
      name: profile.name,
      university: profile.university || '',
      year: profile.year || '',
      major: profile.major || '',
      desiredRole: profile.desiredRole || '',
      bio: profile.bio || '',
      github: profile.links?.github || '',
      portfolio: profile.links?.portfolio || '',
      figma: profile.links?.figma || '',
      linkedin: profile.links?.linkedin || '',
    },
  })

  const [selectedSkills, setSelectedSkills] = useState<string[]>(
    profile.skills || []
  )
  const [avatarUrl, setAvatarUrl] = useState(profile.avatarUrl)
  const [isSaving, setIsSaving] = useState(false)
  const { toast } = useToast()

  const addSkill = (skill: string) => {
    if (!selectedSkills.includes(skill)) {
      setSelectedSkills([...selectedSkills, skill])
    }
  }

  const removeSkill = (skill: string) => {
    setSelectedSkills(selectedSkills.filter((s) => s !== skill))
  }

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Mock upload avatar
      const reader = new FileReader()
      reader.onloadend = () => {
        setAvatarUrl(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const onSubmit = async (data: any) => {
    setIsSaving(true)
    try {
      await onSave({
        name: data.name,
        university: data.university,
        year: parseInt(data.year) || undefined,
        major: data.major,
        desiredRole: data.desiredRole,
        skills: selectedSkills,
        links: {
          github: data.github,
          portfolio: data.portfolio,
          figma: data.figma,
          linkedin: data.linkedin,
        },
        bio: data.bio,
        avatarUrl,
      })

      toast({
        title: 'Lưu thành công',
        description: 'Thông tin hồ sơ đã được cập nhật',
      })
    } catch (error) {
      toast({
        title: 'Lỗi',
        description: 'Không thể lưu thông tin',
        variant: 'destructive',
      })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Avatar */}
        <div className="flex items-center gap-6">
          <div className="relative">
            <Avatar className="h-24 w-24">
              <AvatarImage src={avatarUrl} alt={profile.name} />
              <AvatarFallback className="text-2xl">
                {profile.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <label
              htmlFor="avatar-upload"
              className="absolute bottom-0 right-0 p-1.5 rounded-full bg-primary text-primary-foreground cursor-pointer hover:bg-primary/90 transition-colors"
            >
              <Camera className="h-4 w-4" />
              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarChange}
              />
            </label>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Ảnh đại diện</h3>
            <p className="text-sm text-muted-foreground">
              Tải lên ảnh JPG, PNG hoặc GIF (tối đa 2MB)
            </p>
          </div>
        </div>

        {/* Basic Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name">Họ và tên *</Label>
            <Input id="name" {...register('name', { required: true })} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="desiredRole">Vị trí mong muốn</Label>
            <Input
              id="desiredRole"
              {...register('desiredRole')}
              placeholder="Frontend Developer"
            />
          </div>
        </div>

        {/* Education */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="university">Trường</Label>
            <Input
              id="university"
              {...register('university')}
              placeholder="Đại học FPT"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="major">Chuyên ngành</Label>
            <Input
              id="major"
              {...register('major')}
              placeholder="Công nghệ Thông tin"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="year">Năm học</Label>
            <Input
              id="year"
              type="number"
              {...register('year')}
              placeholder="4"
              min="1"
              max="6"
            />
          </div>
        </div>

        {/* Skills */}
        <div className="space-y-2">
          <Label>Kỹ năng</Label>
          <div className="flex flex-wrap gap-2 mb-3">
            {selectedSkills.map((skill) => (
              <Badge key={skill} variant="secondary" className="gap-1">
                {skill}
                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                  className="hover:text-destructive"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {AVAILABLE_SKILLS.filter((skill) => !selectedSkills.includes(skill))
              .slice(0, 10)
              .map((skill) => (
                <Button
                  key={skill}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => addSkill(skill)}
                >
                  <Plus className="h-3 w-3 mr-1" />
                  {skill}
                </Button>
              ))}
          </div>
        </div>

        {/* Links */}
        <div className="space-y-4">
          <Label>Links</Label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="github" className="text-sm text-muted-foreground">
                GitHub
              </Label>
              <Input
                id="github"
                {...register('github')}
                placeholder="https://github.com/username"
              />
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="portfolio"
                className="text-sm text-muted-foreground"
              >
                Portfolio
              </Label>
              <Input
                id="portfolio"
                {...register('portfolio')}
                placeholder="https://your-portfolio.com"
              />
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="linkedin"
                className="text-sm text-muted-foreground"
              >
                LinkedIn
              </Label>
              <Input
                id="linkedin"
                {...register('linkedin')}
                placeholder="https://linkedin.com/in/username"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="figma" className="text-sm text-muted-foreground">
                Figma
              </Label>
              <Input
                id="figma"
                {...register('figma')}
                placeholder="https://figma.com/@username"
              />
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="space-y-2">
          <Label htmlFor="bio">Mô tả ngắn</Label>
          <Textarea
            id="bio"
            {...register('bio')}
            placeholder="Giới thiệu về bản thân, kinh nghiệm và mục tiêu nghề nghiệp..."
            rows={4}
          />
        </div>

        {/* Submit */}
        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline">
            Hủy
          </Button>
          <Button type="submit" disabled={isSaving}>
            {isSaving ? 'Đang lưu...' : 'Lưu thay đổi'}
          </Button>
        </div>
      </form>
    </Card>
  )
}

export default ProfileForm

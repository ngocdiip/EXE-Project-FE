import CvUpload from '@/components/forms/CvUpload'
import ProfileForm from '@/components/forms/ProfileForm'
import DashboardLayout from '@/layouts/DashboardLayout'
import { mockStudentProfile } from '@/mocks/studentData'
import { StudentProfile } from '@/types/student'
import { useState } from 'react'
import { Helmet } from 'react-helmet'

const StudentProfilePage = () => {
  const [profile, setProfile] = useState<StudentProfile>(mockStudentProfile)

  const handleSaveProfile = async (data: Partial<StudentProfile>) => {
    // Mock API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Update profile
    setProfile({
      ...profile,
      ...data,
      updatedAt: new Date().toISOString(),
    })
  }

  const handleUploadSuccess = (url: string, fileName: string) => {
    setProfile({
      ...profile,
      cvUrl: url,
      cvFileName: fileName,
      updatedAt: new Date().toISOString(),
    })
  }

  const handleRemoveCv = () => {
    setProfile({
      ...profile,
      cvUrl: undefined,
      cvFileName: undefined,
      updatedAt: new Date().toISOString(),
    })
  }

  return (
    <>
      <Helmet>
        <title>Hồ sơ | Student Dashboard</title>
      </Helmet>

      <DashboardLayout>
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold">Hồ sơ cá nhân</h1>
            <p className="text-muted-foreground mt-2">
              Quản lý thông tin và CV của bạn
            </p>
          </div>

          {/* Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Profile Form */}
            <div className="lg:col-span-2">
              <ProfileForm profile={profile} onSave={handleSaveProfile} />
            </div>

            {/* Right: CV Upload */}
            <div className="lg:col-span-1">
              <CvUpload
                currentCvUrl={profile.cvUrl}
                currentCvFileName={profile.cvFileName}
                onUploadSuccess={handleUploadSuccess}
                onRemove={handleRemoveCv}
              />
            </div>
          </div>
        </div>
      </DashboardLayout>
    </>
  )
}

export default StudentProfilePage

import { CompanySettingsForm } from '@/components/forms/CompanySettingsForm'
import DashboardLayout from '@/layouts/DashboardLayout'
import {
  getCompanySettings,
  updateCompanySettings,
} from '@/mocks/companyData'
import { CompanySettings } from '@/types/company'
import { Helmet } from 'react-helmet'

const CompanySettingsPage = () => {
  // Mock company ID
  const companyId = 'company-1'
  
  // Fetch settings
  const settings = getCompanySettings(companyId)

  if (!settings) {
    return (
      <>
        <Helmet>
          <title>Cài đặt - Company Dashboard | SkillBridge</title>
        </Helmet>
        <DashboardLayout>
          <div className="text-center py-12">
            <p className="text-muted-foreground">Không tìm thấy thông tin công ty</p>
          </div>
        </DashboardLayout>
      </>
    )
  }

  const handleSave = async (updatedSettings: Partial<CompanySettings>) => {
    await updateCompanySettings(companyId, updatedSettings)
    // In real app, would refetch or update local state
  }

  return (
    <>
      <Helmet>
        <title>Cài đặt - Company Dashboard | SkillBridge</title>
      </Helmet>

      <DashboardLayout>
        <div className="space-y-8 max-w-4xl">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold">Cài đặt công ty</h1>
            <p className="text-muted-foreground mt-2">
              Quản lý thông tin công ty, logo và các phúc lợi
            </p>
          </div>

          {/* Settings Form */}
          <CompanySettingsForm settings={settings} onSave={handleSave} />
        </div>
      </DashboardLayout>
    </>
  )
}

export default CompanySettingsPage

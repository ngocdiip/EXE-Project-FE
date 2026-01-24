import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useToast } from '@/hooks/use-toast'
import { useUpload } from '@/hooks/useUpload'
import { cn } from '@/lib/utils'
import { CheckCircle2, Eye, FileText, Upload, X } from 'lucide-react'
import { useCallback, useState } from 'react'

interface CvUploadProps {
  currentCvUrl?: string
  currentCvFileName?: string
  onUploadSuccess: (url: string, fileName: string) => void
  onRemove: () => void
}

const CvUpload = ({
  currentCvUrl,
  currentCvFileName,
  onUploadSuccess,
  onRemove,
}: CvUploadProps) => {
  const [isDragging, setIsDragging] = useState(false)
  const { uploadFile, isUploading } = useUpload({
    maxSize: 5 * 1024 * 1024, // 5MB
    allowedTypes: [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ],
  })
  const { toast } = useToast()

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)

      const files = Array.from(e.dataTransfer.files)
      if (files.length > 0) {
        const file = files[0]
        const result = await uploadFile(file)
        if (result) {
          onUploadSuccess(result.url, result.fileName)
        }
      }
    },
    [uploadFile, onUploadSuccess]
  )

  const handleFileSelect = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files
      if (files && files.length > 0) {
        const file = files[0]
        const result = await uploadFile(file)
        if (result) {
          onUploadSuccess(result.url, result.fileName)
        }
      }
    },
    [uploadFile, onUploadSuccess]
  )

  const handleRemove = () => {
    if (confirm('Bạn có chắc chắn muốn xóa CV này?')) {
      onRemove()
      toast({
        title: 'Đã xóa CV',
        description: 'CV của bạn đã được xóa',
      })
    }
  }

  const handlePreview = () => {
    if (currentCvUrl) {
      window.open(currentCvUrl, '_blank')
    }
  }

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold mb-1">Tải lên CV</h3>
          <p className="text-sm text-muted-foreground">
            Chấp nhận file PDF, DOC, DOCX (tối đa 5MB)
          </p>
        </div>

        {currentCvUrl ? (
          // CV Uploaded State
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 border rounded-lg bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900">
              <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/30">
                <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-green-600 dark:text-green-400" />
                  <p className="font-medium truncate">
                    {currentCvFileName || 'CV đã tải lên'}
                  </p>
                </div>
                <p className="text-sm text-muted-foreground">CV hiện tại</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handlePreview}>
                  <Eye className="h-4 w-4 mr-2" />
                  Xem
                </Button>
                <Button variant="outline" size="sm" onClick={handleRemove}>
                  <X className="h-4 w-4 mr-2" />
                  Xóa
                </Button>
              </div>
            </div>

            <div className="text-center">
              <label htmlFor="cv-upload-replace">
                <Button
                  variant="outline"
                  className="w-full"
                  disabled={isUploading}
                  asChild
                >
                  <span>
                    <Upload className="h-4 w-4 mr-2" />
                    {isUploading ? 'Đang tải lên...' : 'Tải lên CV mới'}
                  </span>
                </Button>
                <input
                  id="cv-upload-replace"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  onChange={handleFileSelect}
                  disabled={isUploading}
                />
              </label>
            </div>
          </div>
        ) : (
          // Upload State
          <div
            className={cn(
              'border-2 border-dashed rounded-lg p-8 text-center transition-colors',
              isDragging
                ? 'border-primary bg-primary/5'
                : 'border-border hover:border-primary/50 hover:bg-muted/50'
            )}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="flex flex-col items-center gap-4">
              <div className="p-4 rounded-full bg-muted">
                <Upload className="h-8 w-8 text-muted-foreground" />
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium">
                  {isDragging ? 'Thả file vào đây' : 'Kéo thả file CV vào đây'}
                </p>
                <p className="text-xs text-muted-foreground">
                  hoặc click vào nút bên dưới để chọn file
                </p>
              </div>

              <label htmlFor="cv-upload">
                <Button disabled={isUploading} asChild>
                  <span>
                    <Upload className="h-4 w-4 mr-2" />
                    {isUploading ? 'Đang tải lên...' : 'Chọn file'}
                  </span>
                </Button>
                <input
                  id="cv-upload"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  onChange={handleFileSelect}
                  disabled={isUploading}
                />
              </label>

              <div className="text-xs text-muted-foreground">
                PDF, DOC, DOCX • Tối đa 5MB
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}

export default CvUpload

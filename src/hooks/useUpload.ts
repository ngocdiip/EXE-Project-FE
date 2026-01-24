import { useState } from 'react'
import { useToast } from './use-toast'

interface UploadOptions {
  maxSize?: number // in bytes
  allowedTypes?: string[]
}

interface UploadResult {
  url: string
  fileName: string
}

export const useUpload = (options: UploadOptions = {}) => {
  const {
    maxSize = 5 * 1024 * 1024,
    allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ],
  } = options
  const [isUploading, setIsUploading] = useState(false)
  const { toast } = useToast()

  const validateFile = (file: File): boolean => {
    // Check file size
    if (file.size > maxSize) {
      toast({
        title: 'File quá lớn',
        description: `Kích thước file không được vượt quá ${
          maxSize / (1024 * 1024)
        }MB`,
        variant: 'destructive',
      })
      return false
    }

    // Check file type
    if (!allowedTypes.includes(file.type)) {
      toast({
        title: 'Định dạng file không hợp lệ',
        description: 'Chỉ chấp nhận file PDF, DOC, DOCX',
        variant: 'destructive',
      })
      return false
    }

    return true
  }

  const uploadFile = async (file: File): Promise<UploadResult | null> => {
    if (!validateFile(file)) {
      return null
    }

    setIsUploading(true)

    try {
      // Mock upload - trong production sẽ gọi API thật
      // const formData = new FormData();
      // formData.append('file', file);
      // const response = await apiPost<UploadResult>('/api/v1/upload', formData);

      // Simulate upload delay
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Mock response
      const mockUrl = `https://storage.skillbridge.com/cv/${Date.now()}_${
        file.name
      }`

      toast({
        title: 'Upload thành công',
        description: `File ${file.name} đã được tải lên`,
      })

      return {
        url: mockUrl,
        fileName: file.name,
      }
    } catch (error) {
      toast({
        title: 'Upload thất bại',
        description: 'Có lỗi xảy ra khi tải file lên',
        variant: 'destructive',
      })
      return null
    } finally {
      setIsUploading(false)
    }
  }

  return {
    uploadFile,
    isUploading,
    validateFile,
  }
}

# Student Dashboard - Features Documentation

## 📝 Tổng quan

Bổ sung 2 trang chính cho Student Dashboard:

1. **Hồ sơ cá nhân** (`/dashboard/student/profile`)
2. **Đánh giá** (`/dashboard/student/reviews`)

---

## 🎯 Tính năng đã hoàn thành

### 1. Hồ sơ cá nhân (Profile)

**Route**: `/dashboard/student/profile`

**Components**:

- `ProfileForm` - Form chỉnh sửa thông tin
- `CvUpload` - Upload CV với drag & drop

**Chức năng**:
✅ Upload và thay đổi avatar
✅ Chỉnh sửa thông tin cơ bản (tên, email, trường, năm học, chuyên ngành)
✅ Chọn vị trí mong muốn
✅ Quản lý kỹ năng (thêm/xóa từ danh sách có sẵn)
✅ Thêm links (GitHub, Portfolio, LinkedIn, Figma)
✅ Viết mô tả ngắn về bản thân
✅ Upload CV (PDF/DOC/DOCX, max 5MB)
✅ Drag & drop CV
✅ Xem preview CV
✅ Xóa CV

**Mock Data**: `src/mocks/studentData.ts` - `mockStudentProfile`

---

### 2. Đánh giá (Reviews)

**Route**: `/dashboard/student/reviews`

**Components**:

- `RatingSummary` - Hiển thị tổng hợp đánh giá
- `ReviewList` - Danh sách các review

**Chức năng**:
✅ Hiển thị điểm trung bình (rating average)
✅ Tổng số lượt đánh giá
✅ Phân bố đánh giá theo 5 mức (1-5 sao)
✅ Bar chart trực quan
✅ Danh sách chi tiết các review
✅ Thông tin công ty, job liên quan
✅ Tags đánh giá
✅ Nút "Xem công việc" → navigate đến `/jobs/:id`

**Mock Data**: `src/mocks/studentData.ts` - `mockStudentReviews`, `mockRatingAggregate`

---

## 📁 Cấu trúc File

```
src/
├── components/
│   ├── forms/
│   │   ├── ProfileForm.tsx        # Form thông tin hồ sơ
│   │   └── CvUpload.tsx          # Component upload CV
│   └── ratings/
│       ├── RatingSummary.tsx     # Tổng hợp rating
│       └── ReviewList.tsx        # Danh sách review
├── hooks/
│   └── useUpload.ts              # Hook upload file
├── mocks/
│   └── studentData.ts            # Mock data student
├── pages/dashboard/student/
│   ├── StudentProfilePage.tsx    # Trang hồ sơ
│   └── StudentReviewsPage.tsx    # Trang đánh giá
└── types/
    ├── student.ts                # Types cho student
    └── review.ts                 # Types cho review
```

---

## 🎨 UI/UX

### Profile Form

- **Layout**: 2 cột (Profile Form bên trái, CV Upload bên phải)
- **Avatar**: Click icon camera để upload ảnh mới
- **Skills**: Badge có thể thêm/xóa, danh sách gợi ý 30+ kỹ năng
- **Links**: 4 loại links phổ biến (GitHub, Portfolio, LinkedIn, Figma)
- **Validation**: Real-time validation với React Hook Form
- **Toast**: Success/Error messages khi save

### CV Upload

- **Drag & Drop**: Kéo thả file vào vùng upload
- **File Types**: PDF, DOC, DOCX
- **Max Size**: 5MB
- **States**:
  - Empty state: Hiển thị upload area
  - Uploaded state: Hiển thị file info + actions (Preview/Remove)
- **Actions**:
  - Preview: Mở CV trong tab mới
  - Remove: Xóa CV (có confirm)
  - Replace: Upload CV mới

### Reviews

- **Summary Card**:
  - Điểm số lớn (text-6xl)
  - 5 sao trực quan
  - Bar chart phân bố rating
- **Review Cards**:
  - Avatar công ty
  - Tên công ty + job title
  - Rating sao
  - Comment
  - Tags (badge)
  - Date
  - Button "Xem công việc"

---

## 🔧 Technical Details

### useUpload Hook

```typescript
const { uploadFile, isUploading, validateFile } = useUpload({
  maxSize: 5 * 1024 * 1024, // 5MB
  allowedTypes: ['application/pdf', 'application/msword', ...],
});
```

**Features**:

- File size validation
- File type validation
- Mock upload với delay (simulate API)
- Toast notifications
- Returns: `{ url, fileName }`

### Types

**StudentProfile**:

```typescript
{
  id,
    userId,
    name,
    email,
    avatarUrl,
    university,
    year,
    major,
    desiredRole,
    skills,
    links,
    bio,
    cvUrl,
    cvFileName
}
```

**StudentReview**:

```typescript
{
  id, company, job, rating, comment, tags, createdAt, projectId
}
```

**RatingAggregate**:

```typescript
{
  avg: number,
  total: number,
  dist: { 1: n, 2: n, 3: n, 4: n, 5: n }
}
```

---

## 🔄 Navigation

### Từ các trang khác đến Profile/Reviews:

- Sidebar Dashboard → Click "Hồ sơ" / "Đánh giá"
- Layout có sẵn navigation items

### Từ Reviews đến Job Details:

- Click button "Xem công việc" → `navigate('/jobs/${jobId}')`

### Từ Dashboard/Matches đến Job Details:

- JobCard đã có button "Xem chi tiết" → `navigate('/jobs/${jobId}')`

---

## 🧪 Testing Checklist

### Profile Page

- [ ] Upload avatar thành công
- [ ] Thay đổi thông tin cơ bản
- [ ] Thêm/xóa skills
- [ ] Cập nhật links
- [ ] Save profile → Toast success
- [ ] Upload CV (PDF) thành công
- [ ] Upload CV (DOC/DOCX) thành công
- [ ] Upload file > 5MB → Error
- [ ] Upload file không đúng format → Error
- [ ] Drag & drop CV thành công
- [ ] Preview CV → Mở tab mới
- [ ] Remove CV → Confirm → Xóa thành công

### Reviews Page

- [ ] Rating summary hiển thị đúng
- [ ] Bar chart phân bố đúng tỷ lệ
- [ ] Review list hiển thị đầy đủ
- [ ] Click "Xem công việc" → Navigate đúng
- [ ] Empty state khi chưa có review

### Navigation

- [ ] Từ sidebar click "Hồ sơ" → Đúng trang
- [ ] Từ sidebar click "Đánh giá" → Đúng trang
- [ ] Từ matches click "Xem chi tiết" job → Navigate đúng
- [ ] Từ reviews click "Xem công việc" → Navigate đúng

---

## 🚀 Build & Deploy

```bash
# Build production
npm run build

# Output
✓ 2768 modules transformed
✓ built successfully
```

**Build Status**: ✅ No errors

---

## 📝 Mock Data

### Student Profile

```json
{
  "name": "Nguyễn Văn An",
  "university": "Đại học FPT",
  "year": 4,
  "skills": ["React", "TypeScript", "Node.js", ...],
  "cvUrl": "https://storage.skillbridge.com/cv/...",
  ...
}
```

### Reviews

- 4 reviews từ 3 công ty khác nhau
- Rating: 4.75/5 (3×5★, 1×4★)
- Tags: "Chuyên nghiệp", "Đúng deadline", "Kỹ thuật tốt", ...

---

## 🔮 Future Enhancements

- [ ] Real API integration
- [ ] PDF preview inline (không mở tab mới)
- [ ] CV parsing với AI (extract skills từ CV)
- [ ] Export profile as PDF
- [ ] Share profile link
- [ ] Filter/Sort reviews
- [ ] Pagination cho reviews
- [ ] Upload multiple certificates
- [ ] Portfolio images gallery

---

## 📚 References

- **React Hook Form**: https://react-hook-form.com/
- **shadcn/ui**: https://ui.shadcn.com/
- **Zustand**: https://zustand-demo.pmnd.rs/

---

**Made with ❤️ for SkillBridge**

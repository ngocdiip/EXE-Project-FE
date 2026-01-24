# Company Dashboard Features Documentation

## Overview
This document describes the Company Dashboard features implemented for the SkillBridge application, including Reviews and Settings pages.

## Features Implemented

### 1. Company Reviews Page (`/dashboard/company/reviews`)

#### Purpose
Allows companies to view and manage reviews from students who have worked with them.

#### Components

**CompanyRatingSummary** (`src/components/ratings/CompanyRatingSummary.tsx`)
- Displays overall rating aggregate
- Shows rating distribution (5-star to 1-star)
- Visual progress bars for each rating level
- Total review count

**CompanyReviewList** (`src/components/ratings/CompanyReviewList.tsx`)
- Lists all student reviews
- Shows student avatar, name, and rating
- Displays review comment and tags
- Shows job position associated with review
- Includes "View job detail" button for navigation
- Date formatting in Vietnamese locale

#### Features
- **Rating Filter**: Filter reviews by star rating (1-5 stars or all)
- **Job Filter**: Filter reviews by specific job position
- **Sort Options**:
  - Most Recent (default)
  - Oldest
  - Highest Rating
- **Navigation**: Click to view job details related to each review

#### Mock Data Location
- `src/mocks/companyData.ts`
- Contains 6 sample reviews for company-1
- Rating aggregate with distribution
- Helper functions for data retrieval

---

### 2. Company Settings Page (`/dashboard/company/settings`)

#### Purpose
Allows companies to manage their profile information, logo, and benefits.

#### Components

**CompanySettingsForm** (`src/components/forms/CompanySettingsForm.tsx`)

#### Editable Fields

**Basic Information**
- Company Name (required)
- Website URL
- Description (required, textarea)

**Company Details**
- Size (e.g., "100-500")
- Industry (e.g., "Technology")
- Location (e.g., "Hà Nội")

**Contact Information**
- Email
- Phone
- Address

**Logo Upload**
- File upload with validation
- Image preview
- Max size: 2MB
- Supported formats: PNG, JPG
- Loading state during upload

**Benefits Management**
- Add multiple benefits
- Remove existing benefits
- Visual list with remove buttons
- Press Enter to add new benefit

#### Features
- **Form Validation**: Required fields marked with asterisk
- **Toast Notifications**: Success message on save
- **Loading States**: 
  - Logo upload spinner
  - Save button disabled during submission
- **Mock API Integration**: Simulated save with delay

#### Mock Data Location
- `src/mocks/companyData.ts`
- `mockCompanySettings` object
- `updateCompanySettings()` function
- `uploadCompanyLogo()` function

---

## Type Definitions

### Location: `src/types/company.ts`

```typescript
interface CompanyReview {
  id: string
  companyId: string
  studentId: string
  studentName: string
  studentAvatar?: string
  jobId?: string
  jobTitle?: string
  rating: number
  comment: string
  tags: string[]
  projectId?: string
  createdAt: string
  updatedAt: string
}

interface CompanyRatingAggregate {
  averageRating: number
  totalReviews: number
  ratingDistribution: {
    '5': number
    '4': number
    '3': number
    '2': number
    '1': number
  }
}

interface CompanySettings {
  id: string
  name: string
  logo?: string
  description: string
  website?: string
  size?: string
  industry?: string
  location?: string
  benefits?: string[]
  email?: string
  phone?: string
  address?: string
}

interface CompanyReviewFilters {
  rating?: number
  jobId?: string
  sortBy?: 'recent' | 'rating' | 'oldest'
}
```

---

## Routing

### Routes Added in `src/App.tsx`

```typescript
// Company Dashboard Routes
<Route path="/dashboard/company/reviews" element={<CompanyReviewsPage />} />
<Route path="/dashboard/company/settings" element={<CompanySettingsPage />} />
```

### Navigation Integration
- Routes protected by `RequireRole` with `ROLE_COMPANY`
- Navigation items in `DashboardLayout.tsx`:
  - "Đánh giá" (Reviews) with Star icon
  - "Cài đặt" (Settings) with Settings icon

---

## Mock API Functions

### Location: `src/mocks/companyData.ts`

```typescript
// Get all reviews for a company
getCompanyReviews(companyId: string): CompanyReview[]

// Get rating aggregate for a company
getCompanyRatingAggregate(companyId: string): CompanyRatingAggregate

// Get company settings
getCompanySettings(companyId: string): CompanySettings | null

// Update company settings (async with mock delay)
updateCompanySettings(
  companyId: string,
  settings: Partial<CompanySettings>
): Promise<{ success: boolean; data?: CompanySettings }>

// Upload company logo (async with mock delay)
uploadCompanyLogo(
  companyId: string,
  file: File
): Promise<{ success: boolean; url?: string }>
```

---

## UI/UX Design

### Reviews Page
- **Header**: Title and description
- **Summary Card**: Large rating display with distribution chart
- **Filter Section**: Three-column filter layout (Rating, Job, Sort)
- **Review Cards**: 
  - Student avatar and name
  - Star rating display
  - Job position badge
  - Comment text
  - Tags as badges
  - Navigation button

### Settings Page
- **Header**: Title and description
- **Single Form Card**:
  - Logo upload section with preview
  - Grouped form fields (2-3 columns on desktop)
  - Benefits section with add/remove functionality
  - Action buttons at bottom

### Common Design Elements
- Consistent card styling with hover effects
- Primary color for ratings (yellow stars)
- Responsive layout (mobile-first)
- Loading states for async operations
- Toast notifications for user feedback

---

## Technology Stack

- **React**: UI components
- **TypeScript**: Type safety
- **React Router**: Navigation
- **Tailwind CSS**: Styling
- **shadcn/ui**: UI components
- **Lucide React**: Icons
- **React Helmet**: Page titles
- **Zustand**: State management (auth)

---

## Testing Checklist

### Reviews Page
- [ ] Page loads without errors
- [ ] Rating summary displays correctly
- [ ] Filter by rating works
- [ ] Filter by job works
- [ ] Sort options change order
- [ ] Review cards display all information
- [ ] "View job detail" navigation works
- [ ] Reset filters button works

### Settings Page
- [ ] Page loads without errors
- [ ] Form displays with current settings
- [ ] Logo upload validates file type
- [ ] Logo upload validates file size
- [ ] Logo preview updates after upload
- [ ] All text fields editable
- [ ] Benefits can be added
- [ ] Benefits can be removed
- [ ] Save button shows loading state
- [ ] Toast notification appears on save
- [ ] Form validation for required fields

---

## Future Enhancements

### Reviews Page
- Add pagination for large review lists
- Add search functionality
- Export reviews to CSV/PDF
- Respond to reviews feature
- Report inappropriate reviews

### Settings Page
- Add more company branding options
- Social media links
- Company culture/values section
- Team member management
- Notification preferences
- Billing/subscription settings

---

## Integration Notes

### Mock Data
Currently using static mock data from `src/mocks/companyData.ts`. When integrating with real API:

1. Replace mock functions with API calls
2. Add proper error handling
3. Implement loading states
4. Add data caching/invalidation
5. Update TypeScript types if API response differs

### Authentication
- Pages require `ROLE_COMPANY` role
- Company ID currently hardcoded as 'company-1'
- Should be retrieved from auth context in production

---

## File Structure

```
src/
├── components/
│   ├── forms/
│   │   └── CompanySettingsForm.tsx
│   └── ratings/
│       ├── CompanyRatingSummary.tsx
│       └── CompanyReviewList.tsx
├── pages/
│   └── dashboard/
│       └── company/
│           ├── CompanyReviewsPage.tsx
│           └── CompanySettingsPage.tsx
├── types/
│   └── company.ts
└── mocks/
    └── companyData.ts
```

---

## Maintenance

- Update mock data as needed for testing
- Keep TypeScript types in sync with API
- Maintain consistent UI patterns across dashboard
- Update documentation when features change
- Add new filters/features as requirements evolve

---

**Last Updated**: 2024-02-26
**Version**: 1.0.0
**Author**: Development Team

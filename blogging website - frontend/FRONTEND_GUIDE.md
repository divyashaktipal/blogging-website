# BlogHub Frontend - Development Guide

## Setup Instructions

### 1. Install Dependencies
```bash
cd "blogging website - frontend"
npm install
```

### 2. Environment Configuration
Create a `.env` file from `.env.example`:
```bash
cp .env.example .env
```

Configure the API URL (default is http://localhost:5000/api):
```
VITE_API_URL=http://localhost:5000/api
```

### 3. Start Development Server
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Project Structure

```
src/
├── pages/           # Page components for each route
├── components/      # Reusable UI components
├── common/          # Shared utilities, hooks, APIs
├── imgs/            # Image assets
├── App.jsx          # Main app routing
├── main.jsx         # App entry point
└── index.css        # Global styles
```

## Key Features

### Responsive Design
- Mobile-first approach with Tailwind CSS
- Breakpoints: sm (640px), md (768px), lg (1024px)
- All pages optimized for mobile, tablet, and desktop

### Minimalist Design
- Clean, simple color palette (Black, Grey, Purple)
- Consistent button styling with hover effects
- Minimal animations for smooth UX
- Proper spacing and typography

### Components

#### Pages
- **Home**: Browse and search blogs with tag filtering
- **Editor**: Create and edit blog posts with rich text editor
- **Blog**: View blog details with comments section
- **Search**: Search results with filtering
- **Profile**: View user profile and blogs
- **Edit Profile**: Update user information
- **Dashboard**: View analytics and blog statistics
- **Manage Blogs**: Edit, delete, and manage published blogs
- **Notifications**: View user notifications
- **Change Password**: Update password securely
- **Auth**: Login and signup pages
- **404**: Not found page

#### Reusable Components
- `InputBox`: Styled input field
- `Loader`: Loading spinner
- `NoData`: Empty state
- `LoadMore`: Pagination button
- `BlogPostCard`: Blog preview card
- `CommentCard`: Comment display
- `NotificationCard`: Notification item
- `Tags`: Tag filter pills
- `UserCard`: User profile card
- `InPageNavigation`: Tab navigation

### Styling

#### Color Palette
- Primary: Black (#242424)
- Secondary: Purple (#8B46FF)
- Accent: Red (#FF4E4E)
- Background: Grey (#F3F3F3)
- Text: Dark Grey (#6B6B6B)
- Hover: Darken 20%

#### Button Styles
All buttons use consistent styling:
- Primary: Black background with white text
- Secondary: Grey background with black text
- Hover: Reduced opacity effect
- Rounded corners (rounded-lg or rounded-full)

### State Management
- **AuthContext**: User authentication and profile
- **useLocalStorage**: Persistent state
- **useFetch**: API data fetching
- **usePagination**: Page navigation
- **useForm**: Form handling

### API Integration
All API calls go through `src/common/api.js`:
- `authAPI`: Login, signup, logout
- `blogAPI`: CRUD operations for blogs
- `commentAPI`: Comment management
- `userAPI`: User profile operations
- `notificationAPI`: Notification handling

### Authentication
- Token-based authentication (stored in localStorage)
- Protected routes with AuthContext
- Automatic token inclusion in all API requests
- Session persistence on page reload

## Build for Production

```bash
npm run build
```

## Linting

```bash
npm run lint
```

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimization
- Code splitting with React Router
- Lazy loading of components
- Optimized images and assets
- Minimal CSS with Tailwind
- Smooth animations with CSS transitions

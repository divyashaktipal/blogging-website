# BlogHub Frontend

A modern, responsive blogging platform built with React, Vite, and Tailwind CSS.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

1. Navigate to the frontend directory:
```bash
cd "blogging website - frontend"
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Start development server:
```bash
npm run dev
```

Access the application at `http://localhost:5173`

## ✨ Features

- 📝 **Create & Publish**: Write and publish blogs with rich text editor
- 🔍 **Search & Discover**: Find blogs with advanced search and tag filtering
- 💬 **Community**: Comment and engage with other writers
- 👤 **User Profiles**: Create profiles and follow other authors
- 📊 **Analytics**: Track blog views, likes, and engagement
- 🔔 **Notifications**: Real-time notifications for interactions
- 📱 **Responsive**: Fully responsive design for all devices
- 🎨 **Minimalist UI**: Clean, simple design with consistent styling

## 🛠️ Tech Stack

- **React 18.2.0** - UI library
- **Vite 4.4.5** - Build tool
- **Tailwind CSS 3.3.3** - Styling
- **React Router v6** - Routing
- **Editor.js** - Rich text editor
- **Framer Motion** - Animations
- **Axios** - HTTP client

## 📁 Project Structure

```
src/
├── pages/                  # 12 page components
├── components/            # 20+ reusable components
├── common/
│   ├── api.js            # API services
│   ├── auth-context.jsx  # Auth state management
│   ├── hooks.js          # Custom React hooks
│   └── utils.js          # Utility functions
├── App.jsx               # Main app with routing
├── main.jsx              # Entry point
└── index.css             # Global styles
```

## 📄 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Blog feed with search & filtering |
| Editor | `/editor` | Create/edit blogs |
| Blog | `/blog/:id` | View blog with comments |
| Search | `/search/:query` | Search results |
| Login | `/login` | User authentication |
| Signup | `/signup` | User registration |
| Profile | `/user/:id` | User profile & blogs |
| Edit Profile | `/edit-profile` | Update profile |
| Dashboard | `/dashboard` | Analytics & stats |
| Manage Blogs | `/manage-blogs` | Blog management |
| Notifications | `/notifications` | User notifications |
| Change Password | `/change-password` | Update password |
| 404 | `*` | Not found page |

## 🎨 Design System

### Color Palette
- **Primary**: Black (#242424)
- **Secondary**: Grey (#F3F3F3)
- **Accent**: Purple (#8B46FF)
- **Alert**: Red (#FF4E4E)
- **Text**: Dark Grey (#6B6B6B)

### Button Styles
All buttons use consistent styling:
- **Primary**: Black background with white text
- **Secondary**: Grey background with black text
- **Hover Effects**: Opacity changes and color transitions
- **Rounded**: `rounded-full` (pill), `rounded-lg` (standard)

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🧩 Key Components

### Layout
- **Navbar** - Main navigation with search
- **SideNavbar** - Mobile navigation drawer
- **UserNavigation** - Desktop sidebar

### Common
- **InputBox** - Form input
- **Loader** - Loading spinner
- **NoData** - Empty state
- **Tags** - Filter pills
- **InPageNavigation** - Tabs

### Blog
- **BlogPostCard** - Blog preview
- **BlogContent** - Article display
- **BlogInteraction** - Engagement buttons
- **BlogEditor** - Rich text editor

### Comments
- **Comments** - Comments section
- **CommentCard** - Individual comment
- **CommentField** - Input box

### User
- **UserCard** - Profile card
- **About** - About section

## 🔐 Authentication

- Token-based authentication
- AuthContext for state management
- Protected routes
- Session persistence
- Automatic token injection in API calls

## 🎯 State Management

### AuthContext
- User authentication state
- Login/signup/logout
- User profile

### Custom Hooks
- **useLocalStorage** - Persistent state
- **useFetch** - API fetching
- **usePagination** - Pagination
- **useForm** - Form handling

## 🔌 API Integration

Centralized API in `src/common/api.js`:

```javascript
// Auth
authAPI.signup()
authAPI.login()
authAPI.logout()

// Blogs
blogAPI.getAll()
blogAPI.getById()
blogAPI.search()
blogAPI.create()
blogAPI.update()
blogAPI.delete()
blogAPI.publish()
blogAPI.like()

// Comments
commentAPI.getByBlogId()
commentAPI.create()
commentAPI.delete()

// Users
userAPI.getProfile()
userAPI.getCurrentUser()
userAPI.updateProfile()
userAPI.changePassword()
userAPI.follow()
userAPI.unfollow()

// Notifications
notificationAPI.getAll()
notificationAPI.markAsRead()
notificationAPI.delete()
```

## 🏗️ Build & Deploy

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

### Preview Build
```bash
npm run preview
```

### Lint
```bash
npm run lint
```

## 📊 Performance

✅ Fast page loads with Vite
✅ Code splitting by routes
✅ Optimized images
✅ Minimal CSS with Tailwind
✅ Lazy loading components
✅ Smooth 60fps animations

## 📱 Responsive Features

✅ Mobile-first design
✅ Hamburger menu on mobile
✅ Touch-friendly buttons
✅ Responsive grids
✅ Adaptive typography
✅ Horizontal scroll tables

## 🎨 Minimalist Design

✅ Clean layouts
✅ Consistent spacing
✅ Simple color scheme
✅ Readable typography
✅ Minimal decorations
✅ Content focused
✅ Smooth interactions

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📝 Environment Variables

Create `.env` file:
```
VITE_API_URL=http://localhost:5000/api
```

## 🐛 Troubleshooting

### Port in Use
```bash
npm run dev -- --port 3000
```

### Clear Cache
```bash
rm -rf node_modules
npm install
```

### Build Issues
```bash
npm run build -- --verbose
```

## 📚 Documentation

- [FRONTEND_GUIDE.md](./FRONTEND_GUIDE.md) - Detailed development guide
- [IMPLEMENTATION_SUMMARY.md](../IMPLEMENTATION_SUMMARY.md) - Feature summary

## 🤝 Contributing

1. Create feature branch
2. Make changes
3. Test responsiveness
4. Submit PR

## 📄 License

MIT License

## 💬 Support

Create an issue for bugs and feature requests.

---

**Built with ❤️ for bloggers worldwide**

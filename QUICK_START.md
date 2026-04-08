# BlogHub - Complete MERN Implementation

This is a complete MERN (MongoDB, Express, React, Node.js) blogging platform with a fully functional frontend and database schema.

## 📁 Project Structure

```
mern-blogging-website-master/
├── blogging website - frontend/    (React + Vite)
│   ├── src/
│   │   ├── pages/                 (12 pages)
│   │   ├── components/            (25+ components)
│   │   ├── common/                (API, hooks, utils)
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── README.md
│   └── .env.example
│
├── server/                         (Node.js + Express)
│   ├── Schema/                     (Database models)
│   │   ├── User.js
│   │   ├── Blog.js
│   │   ├── Comment.js
│   │   └── Notification.js
│   ├── server.js
│   ├── package.json
│   └── requests.rest
│
└── IMPLEMENTATION_SUMMARY.md       (Feature summary)
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn
- MongoDB running locally or connection string

### 1. Setup Backend (Server)

```bash
cd server
npm install
```

Create a `.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bloghub
JWT_SECRET=your_secret_key
```

Start the server:
```bash
node server.js
# or use nodemon for development
npm install -g nodemon
nodemon server.js
```

Server will run at `http://localhost:5000`

### 2. Setup Frontend

```bash
cd "blogging website - frontend"
npm install
```

Create a `.env` file:
```
VITE_API_URL=http://localhost:5000/api
```

Start development server:
```bash
npm run dev
```

Frontend will run at `http://localhost:5173`

### 3. Access Application

- **Frontend**: http://localhost:5173
- **API**: http://localhost:5000/api

## 📋 Frontend Features

### ✅ Complete Pages (12)
1. **Home Page** - Browse blogs with search & tag filtering
2. **Editor Page** - Create/edit blogs with rich text editor
3. **Blog Detail** - View full blog with comments
4. **Search Results** - Search functionality with filters
5. **Login Page** - User authentication
6. **Signup Page** - User registration
7. **User Profile** - View user profile & blogs
8. **Edit Profile** - Update user information
9. **Dashboard** - Analytics and statistics
10. **Manage Blogs** - Edit/delete blogs
11. **Notifications** - View notifications
12. **Change Password** - Update password

### ✅ Components (25+)
- Navbar with search and user menu
- Responsive sidebar navigation
- Blog post cards and components
- Comment system
- Input fields and forms
- Loading states
- Empty states
- Notification cards
- User profile cards
- Tag filters
- Tab navigation

### ✅ Features
- **Authentication** - Login/signup with JWT
- **Blog Management** - Create, edit, publish, delete
- **Comments** - Add, view, delete comments
- **Search** - Full-text search with filtering
- **User Profiles** - View profiles, follow users
- **Notifications** - Real-time notifications
- **Analytics** - Blog statistics
- **Responsive** - Mobile, tablet, desktop

## 🎨 Design Highlights

### Minimalist Design
- Clean, simple layouts
- 5-color palette
- Consistent spacing
- Readable typography
- Minimal decorations

### Responsive Design
- Mobile-first approach
- 3 breakpoints (640px, 1024px)
- Hamburger menu on mobile
- Touch-friendly buttons
- Adaptive layouts

### Consistent Styling
- All buttons use black (primary) or grey (secondary)
- Purple accent color
- Red for destructive actions
- Smooth hover effects
- 60fps animations

## 🏗️ Backend Schema

### User Model
```javascript
{
  fullname: String,
  email: String (unique),
  password: String (hashed),
  avatar: String (URL),
  bio: String,
  followers: [ObjectId],
  following: [ObjectId],
  createdAt: Date
}
```

### Blog Model
```javascript
{
  title: String,
  description: String,
  content: Mixed,
  author: ObjectId,
  tags: [String],
  image: String (URL),
  status: 'draft' | 'published',
  likes: [ObjectId],
  views: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Comment Model
```javascript
{
  content: String,
  author: ObjectId,
  blog: ObjectId,
  likes: [ObjectId],
  replies: [ObjectId],
  createdAt: Date
}
```

### Notification Model
```javascript
{
  recipient: ObjectId,
  type: 'comment' | 'like' | 'follow',
  content: String,
  relatedUser: ObjectId,
  relatedBlog: ObjectId,
  read: Boolean,
  createdAt: Date
}
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Blogs
- `GET /api/blog` - Get all blogs
- `GET /api/blog/:id` - Get single blog
- `GET /api/blog/search?q=query` - Search blogs
- `POST /api/blog` - Create blog
- `PUT /api/blog/:id` - Update blog
- `DELETE /api/blog/:id` - Delete blog
- `POST /api/blog/:id/like` - Like blog

### Comments
- `GET /api/comment/blog/:blogId` - Get comments
- `POST /api/comment` - Create comment
- `DELETE /api/comment/:id` - Delete comment

### Users
- `GET /api/user/:id` - Get user profile
- `GET /api/user/me` - Get current user
- `PUT /api/user/update-profile` - Update profile
- `POST /api/user/change-password` - Change password
- `POST /api/user/:id/follow` - Follow user
- `POST /api/user/:id/unfollow` - Unfollow user

### Notifications
- `GET /api/notification` - Get notifications
- `PUT /api/notification/:id/read` - Mark as read
- `DELETE /api/notification/:id` - Delete notification

## 🔐 Authentication Flow

1. User signs up with email & password
2. Password is hashed with bcrypt
3. JWT token is generated
4. Token is stored in localStorage
5. Token is sent with every API request
6. Token is verified on backend
7. Logout removes token

## 📦 Direct Start Commands

### Backend
```bash
cd server
npm install
node server.js
```

### Frontend
```bash
cd "blogging website - frontend"
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

## 🛠️ Technology Stack

### Frontend
- React 18.2.0
- Vite 4.4.5
- Tailwind CSS 3.3.3
- React Router v6
- Editor.js
- Axios
- Framer Motion

### Backend
- Node.js
- Express.js
- MongoDB
- JWT
- bcryptjs
- CORS

## 📊 Database Setup

### MongoDB Local Setup
```bash
# Windows
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### MongoDB Atlas (Cloud)
1. Create account at mongodb.com
2. Create cluster
3. Get connection string
4. Add to `.env` in server folder

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find and kill process using port
lsof -i :5000
kill -9 <PID>
```

### Module Not Found
```bash
rm -rf node_modules package-lock.json
npm install
```

### CORS Error
- Check API URL in frontend `.env`
- Ensure backend is running
- Check CORS configuration

### MongoDB Connection Error
- Verify MongoDB is running
- Check connection string
- Verify database exists

## 📚 Documentation

- **Frontend** - See `blogging website - frontend/README.md`
- **Frontend Guide** - See `blogging website - frontend/FRONTEND_GUIDE.md`
- **Implementation** - See `IMPLEMENTATION_SUMMARY.md`
- **Backend** - See `server/requests.rest` for API examples

## 🎯 Next Steps

1. ✅ Install dependencies
2. ✅ Start MongoDB
3. ✅ Start backend server
4. ✅ Start frontend dev server
5. ✅ Open browser to frontend
6. ✅ Create account
7. ✅ Start blogging!

## 🚀 Deployment

### Frontend (Vercel)
```bash
cd "blogging website - frontend"
npm run build
# Upload dist folder or connect GitHub repo
```

### Backend (Heroku/Railway)
```bash
cd server
# Push to Git
git push heroku main
```

### Environment Variables
Update API URL in frontend for production:
```
VITE_API_URL=https://your-api.com/api
```

## 📞 Support

For issues:
1. Check backend is running
2. Check MongoDB connection
3. Check API URL in .env
4. Check browser console for errors
5. Check backend logs

## 📄 License

MIT License

---

**Ready to start blogging! 🎉**

Follow the Quick Start section above to get up and running in minutes.

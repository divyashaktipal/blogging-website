import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar.component';
import HomePage from './pages/home.page';
import EditorPage from './pages/editor.pages';
import BlogPage from './pages/blog.page';
import SearchPage from './pages/search.page';
import UserAuthForm from './pages/userAuthForm.page';
import ProfilePage from './pages/profile.page';
import EditProfilePage from './pages/edit-profile.page';
import DashboardPage from './pages/dashboard.page';
import ManageBlogsPage from './pages/manage-blogs.page';
import ChangePasswordPage from './pages/change-password.page';
import NotificationsPage from './pages/notifications.page';
import NotFoundPage from './pages/404.page';

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/editor" element={<EditorPage />} />
        <Route path="/blog/:blogId" element={<BlogPage />} />
        <Route path="/search/:query" element={<SearchPage />} />
        <Route path="/login" element={<UserAuthForm type="login" />} />
        <Route path="/signup" element={<UserAuthForm type="signup" />} />
        <Route path="/user/:userId" element={<ProfilePage />} />
        <Route path="/edit-profile" element={<EditProfilePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/manage-blogs" element={<ManageBlogsPage />} />
        <Route path="/change-password" element={<ChangePasswordPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
};

export default App;
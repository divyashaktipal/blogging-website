import { Link } from 'react-router-dom';
import { useAuth } from '../common/auth-context';

const UserNavigation = () => {
  const { user } = useAuth();

  return (
    <aside className="hidden md:block w-64 h-screen sticky top-20 border-r border-grey">
      <div className="p-6">
        <h3 className="font-gelasio text-xl font-bold mb-6">Navigation</h3>
        
        <nav className="space-y-2">
          <Link
            to="/"
            className="sidebar-link"
          >
            <i className="fi fi-rr-home"></i>
            <span>Home</span>
          </Link>
          
          <Link
            to="/editor"
            className="sidebar-link"
          >
            <i className="fi fi-rr-pencil"></i>
            <span>Write</span>
          </Link>

          <Link
            to="/notifications"
            className="sidebar-link"
          >
            <i className="fi fi-rr-bell"></i>
            <span>Notifications</span>
          </Link>

          {user && (
            <>
              <Link
                to="/dashboard"
                className="sidebar-link"
              >
                <i className="fi fi-rr-chart-simple"></i>
                <span>Dashboard</span>
              </Link>

              <Link
                to="/manage-blogs"
                className="sidebar-link"
              >
                <i className="fi fi-rr-document"></i>
                <span>Manage Blogs</span>
              </Link>

              <Link
                to="/bookmarks"
                className="sidebar-link"
              >
                <i className="fi fi-rr-bookmark"></i>
                <span>Bookmarks</span>
              </Link>
            </>
          )}
        </nav>
      </div>
    </aside>
  );
};

export default UserNavigation;

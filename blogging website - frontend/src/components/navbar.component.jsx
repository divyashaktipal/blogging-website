import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../common/auth-context';

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [userMenu, setUserMenu] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated, logout, user } = useAuth();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search/${searchQuery}`);
      setSearchQuery('');
      setShowSearch(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setUserMenu(false);
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="font-gelasio text-2xl font-bold text-black">
        BlogHub
      </Link>

      <div className="hidden md:flex flex-1 items-center max-w-xs">
        <form onSubmit={handleSearch} className="w-full relative">
          <input
            type="text"
            placeholder="Search blogs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-grey px-4 py-2 rounded-full text-sm placeholder-dark-grey/50 focus:bg-white focus:border-purple/30 outline-none border border-grey"
          />
          <button type="submit" className="absolute right-3 top-2">
            <i className="fi fi-rr-search text-dark-grey"></i>
          </button>
        </form>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        <button
          onClick={() => setShowSearch(!showSearch)}
          className="md:hidden text-lg text-dark-grey hover:text-black"
        >
          <i className="fi fi-rr-search"></i>
        </button>

        {isAuthenticated ? (
          <>
            <Link
              to="/editor"
              className="bg-black text-white text-xs md:text-sm px-4 py-2 rounded-full hover:bg-opacity-80 transition-all"
            >
              Write
            </Link>
            <button className="relative text-lg text-dark-grey hover:text-black transition-colors">
              <i className="fi fi-rr-bell"></i>
              <span className="absolute -top-1 -right-1 bg-red text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                3
              </span>
            </button>
            <div className="relative">
              <button 
                onClick={() => setUserMenu(!userMenu)}
                className="text-lg text-dark-grey hover:text-black transition-colors"
              >
                <i className="fi fi-rr-user"></i>
              </button>
              {userMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-grey rounded-lg shadow-lg py-2 z-50 animate-slideDown">
                  <div className="px-4 py-2 border-b border-grey text-sm">
                    <p className="font-medium">{user?.fullname || 'User'}</p>
                    <p className="text-dark-grey text-xs">{user?.email}</p>
                  </div>
                  <Link
                    to={`/user/${user?.id}`}
                    className="block px-4 py-2 text-sm text-black hover:bg-grey transition-colors"
                  >
                    View Profile
                  </Link>
                  <Link
                    to="/edit-profile"
                    className="block px-4 py-2 text-sm text-black hover:bg-grey transition-colors"
                  >
                    Edit Profile
                  </Link>
                  <Link
                    to="/manage-blogs"
                    className="block px-4 py-2 text-sm text-black hover:bg-grey transition-colors"
                  >
                    Manage Blogs
                  </Link>
                  <Link
                    to="/dashboard"
                    className="block px-4 py-2 text-sm text-black hover:bg-grey transition-colors"
                  >
                    Dashboard
                  </Link>
                  <Link
                    to="/change-password"
                    className="block px-4 py-2 text-sm text-black hover:bg-grey transition-colors"
                  >
                    Change Password
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red hover:bg-grey transition-colors"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="text-black text-xs md:text-sm px-4 py-2 border border-black rounded-full hover:bg-black hover:text-white transition-all"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="bg-black text-white text-xs md:text-sm px-4 py-2 rounded-full hover:bg-opacity-80 transition-all"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>

      {/* Mobile Search */}
      {showSearch && (
        <form
          onSubmit={handleSearch}
          className="absolute top-full left-0 right-0 bg-white border-b border-grey p-4 md:hidden animate-slideDown"
        >
          <div className="relative">
            <input
              type="text"
              placeholder="Search blogs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-grey px-4 py-2 rounded-full text-sm placeholder-dark-grey/50 focus:bg-white focus:border-purple/30 outline-none border border-grey"
            />
            <button type="submit" className="absolute right-3 top-2">
              <i className="fi fi-rr-search text-dark-grey"></i>
            </button>
          </div>
        </form>
      )}
    </nav>
  );
};

export default Navbar;

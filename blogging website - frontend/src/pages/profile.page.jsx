const ProfilePage = () => {
  const [userProfile] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    bio: 'Passionate about web development and tech writing.',
    image: 'https://via.placeholder.com/150x150?text=Profile',
    blogs: 15,
    followers: 234,
    following: 89,
    joinDate: 'January 2024'
  });

  const [userBlogs] = useState([
    { id: 1, title: 'React Hooks Guide', date: '2024-03-20', views: 245, likes: 32 },
    { id: 2, title: 'Node.js Best Practices', date: '2024-03-18', views: 189, likes: 28 }
  ]);

  return (
    <section className="h-cover bg-grey">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="bg-white rounded-lg p-8 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8 mb-8">
            <img
              src={userProfile.image}
              alt={userProfile.name}
              className="w-32 h-32 rounded-full"
            />
            <div className="flex-1">
              <h1 className="font-gelasio text-4xl font-bold mb-2">{userProfile.name}</h1>
              <p className="text-dark-grey text-lg mb-4">{userProfile.bio}</p>
              <p className="text-sm text-dark-grey mb-6">
                Joined {userProfile.joinDate}
              </p>
              <button className="bg-black text-white px-8 py-3 rounded-lg hover:bg-opacity-80">
                Follow
              </button>
            </div>
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <p className="font-bold text-2xl">{userProfile.blogs}</p>
                <p className="text-sm text-dark-grey">Blogs</p>
              </div>
              <div className="text-center">
                <p className="font-bold text-2xl">{userProfile.followers}</p>
                <p className="text-sm text-dark-grey">Followers</p>
              </div>
              <div className="text-center">
                <p className="font-bold text-2xl">{userProfile.following}</p>
                <p className="text-sm text-dark-grey">Following</p>
              </div>
            </div>
          </div>
        </div>

        {/* User Blogs */}
        <div className="bg-white rounded-lg p-8">
          <h2 className="font-gelasio text-2xl font-bold mb-6">Recent Blogs</h2>
          <div className="space-y-4">
            {userBlogs.map((blog) => (
              <div
                key={blog.id}
                className="border border-grey rounded-lg p-4 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-gelasio text-xl font-bold">{blog.title}</h3>
                  <div className="text-sm text-dark-grey">{blog.date}</div>
                </div>
                <div className="flex gap-6 text-sm text-dark-grey">
                  <span>{blog.views} views</span>
                  <span>{blog.likes} likes</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfilePage;

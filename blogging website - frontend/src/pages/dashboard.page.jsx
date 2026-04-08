import { useState } from 'react';

const DashboardPage = () => {
  const [stats] = useState({
    totalBlogs: 15,
    totalViews: 3456,
    totalLikes: 234,
    totalComments: 45,
    recentViews: 234
  });

  const [blogStats] = useState([
    { id: 1, title: 'React Hooks Guide', views: 456, likes: 32, comments: 8 },
    { id: 2, title: 'Node.js Best Practices', views: 389, likes: 28, comments: 5 },
    { id: 3, title: 'CSS Grid Mastery', views: 234, likes: 15, comments: 3 }
  ]);

  return (
    <section className="h-cover bg-grey">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="font-gelasio text-4xl font-bold mb-8">Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <div className="bg-white rounded-lg p-6">
            <p className="text-dark-grey text-sm mb-2">Total Blogs</p>
            <p className="font-gelasio text-4xl font-bold">{stats.totalBlogs}</p>
          </div>
          <div className="bg-white rounded-lg p-6">
            <p className="text-dark-grey text-sm mb-2">Total Views</p>
            <p className="font-gelasio text-4xl font-bold">{stats.totalViews}</p>
          </div>
          <div className="bg-white rounded-lg p-6">
            <p className="text-dark-grey text-sm mb-2">Total Likes</p>
            <p className="font-gelasio text-4xl font-bold">{stats.totalLikes}</p>
          </div>
          <div className="bg-white rounded-lg p-6">
            <p className="text-dark-grey text-sm mb-2">Total Comments</p>
            <p className="font-gelasio text-4xl font-bold">{stats.totalComments}</p>
          </div>
          <div className="bg-white rounded-lg p-6">
            <p className="text-dark-grey text-sm mb-2">This Month</p>
            <p className="font-gelasio text-4xl font-bold">{stats.recentViews}</p>
          </div>
        </div>

        {/* Top Blogs */}
        <div className="bg-white rounded-lg p-8">
          <h2 className="font-gelasio text-2xl font-bold mb-6">Top Performing Blogs</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-grey">
                  <th className="text-left py-3 px-4 font-medium">Blog Title</th>
                  <th className="text-left py-3 px-4 font-medium">Views</th>
                  <th className="text-left py-3 px-4 font-medium">Likes</th>
                  <th className="text-left py-3 px-4 font-medium">Comments</th>
                </tr>
              </thead>
              <tbody>
                {blogStats.map((blog) => (
                  <tr key={blog.id} className="border-b border-grey hover:bg-grey transition-colors">
                    <td className="py-3 px-4">{blog.title}</td>
                    <td className="py-3 px-4">{blog.views}</td>
                    <td className="py-3 px-4">{blog.likes}</td>
                    <td className="py-3 px-4">{blog.comments}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPage;

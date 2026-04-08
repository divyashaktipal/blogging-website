import { useState } from 'react';
import NoData from '../components/nodata.component';

const ManageBlogsPage = () => {
  const [blogs, setBlogs] = useState([
    {
      id: 1,
      title: 'React Hooks Guide',
      status: 'published',
      date: '2024-03-20',
      views: 456,
      likes: 32
    },
    {
      id: 2,
      title: 'Node.js Best Practices',
      status: 'published',
      date: '2024-03-18',
      views: 389,
      likes: 28
    },
    {
      id: 3,
      title: 'CSS Grid Mastery',
      status: 'draft',
      date: '2024-03-15',
      views: 0,
      likes: 0
    }
  ]);

  const [filter, setFilter] = useState('all');

  const filteredBlogs = blogs.filter(blog => 
    filter === 'all' || blog.status === filter
  );

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      setBlogs(blogs.filter(blog => blog.id !== id));
    }
  };

  return (
    <section className="h-cover bg-grey">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-gelasio text-4xl font-bold">Manage Blogs</h1>
          <a
            href="/editor"
            className="bg-black text-white px-6 py-3 rounded-lg hover:bg-opacity-80"
          >
            Create New Blog
          </a>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'all'
                ? 'bg-black text-white'
                : 'bg-white text-black hover:bg-grey'
            }`}
          >
            All ({blogs.length})
          </button>
          <button
            onClick={() => setFilter('published')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'published'
                ? 'bg-black text-white'
                : 'bg-white text-black hover:bg-grey'
            }`}
          >
            Published ({blogs.filter(b => b.status === 'published').length})
          </button>
          <button
            onClick={() => setFilter('draft')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'draft'
                ? 'bg-black text-white'
                : 'bg-white text-black hover:bg-grey'
            }`}
          >
            Drafts ({blogs.filter(b => b.status === 'draft').length})
          </button>
        </div>

        {/* Blogs Table */}
        {filteredBlogs.length > 0 ? (
          <div className="bg-white rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-grey">
                  <tr>
                    <th className="text-left py-4 px-6 font-medium">Title</th>
                    <th className="text-left py-4 px-6 font-medium">Status</th>
                    <th className="text-left py-4 px-6 font-medium">Date</th>
                    <th className="text-left py-4 px-6 font-medium">Views</th>
                    <th className="text-left py-4 px-6 font-medium">Likes</th>
                    <th className="text-left py-4 px-6 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBlogs.map((blog) => (
                    <tr key={blog.id} className="border-t border-grey hover:bg-grey">
                      <td className="py-4 px-6 font-medium">{blog.title}</td>
                      <td className="py-4 px-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          blog.status === 'published'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {blog.status.charAt(0).toUpperCase() + blog.status.slice(1)}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-dark-grey">{blog.date}</td>
                      <td className="py-4 px-6">{blog.views}</td>
                      <td className="py-4 px-6">{blog.likes}</td>
                      <td className="py-4 px-6">
                        <div className="flex gap-2">
                          <button className="text-black hover:text-purple">
                            <i className="fi fi-rr-pencil"></i>
                          </button>
                          <button className="text-red hover:text-opacity-80">
                            <i className="fi fi-rr-trash" onClick={() => handleDelete(blog.id)}></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <NoData message="No blogs found" />
        )}
      </div>
    </section>
  );
};

export default ManageBlogsPage;

import { useState } from 'react';
import InputBox from '../components/input.component';
import LoadMore from '../components/load-more.component';
import NoData from '../components/nodata.component';

const HomePage = () => {
  const [blogs, setBlogs] = useState([
    {
      id: 1,
      title: 'Getting Started with React',
      description: 'Learn the basics of React and start building modern web applications.',
      author: 'John Doe',
      date: '2024-03-25',
      readTime: 5,
      image: 'https://via.placeholder.com/400x250?text=React+Guide',
      tags: ['React', 'JavaScript', 'Web']
    },
    {
      id: 2,
      title: 'Advanced Node.js Patterns',
      description: 'Explore advanced patterns and best practices in Node.js development.',
      author: 'Jane Smith',
      date: '2024-03-24',
      readTime: 8,
      image: 'https://via.placeholder.com/400x250?text=Node.js+Patterns',
      tags: ['Node.js', 'Backend', 'JavaScript']
    }
  ]);

  const [searchFilter, setSearchFilter] = useState('');
  const [selectedTag, setSelectedTag] = useState(null);

  const filteredBlogs = blogs.filter(blog => {
    const matchesSearch = blog.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
                         blog.description.toLowerCase().includes(searchFilter.toLowerCase());
    const matchesTag = !selectedTag || blog.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  const allTags = [...new Set(blogs.flatMap(b => b.tags))];

  return (
    <section className="h-cover">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="mb-12">
          <h1 className="font-gelasio text-4xl md:text-5xl font-bold mb-4">
            Welcome to BlogHub
          </h1>
          <p className="text-dark-grey text-lg md:text-xl max-w-2xl">
            Discover stories, ideas, and insights from writers around the world.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <InputBox
              placeholder="Search blogs..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              icon="fi-rr-search"
            />
          </div>
        </div>

        {/* Tags Filter */}
        <div className="mb-8 flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedTag(null)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              !selectedTag
                ? 'bg-black text-white'
                : 'bg-grey text-black hover:bg-dark-grey/10'
            }`}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedTag === tag
                  ? 'bg-black text-white'
                  : 'bg-grey text-black hover:bg-dark-grey/10'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Blogs Grid */}
        {filteredBlogs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredBlogs.map((blog) => (
              <div
                key={blog.id}
                className="bg-white border border-grey rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="overflow-hidden h-48 bg-grey">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-gelasio text-xl font-bold mb-2 line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-dark-grey text-sm mb-3 line-clamp-2">
                    {blog.description}
                  </p>
                  <div className="flex items-center justify-between mb-3 text-xs text-dark-grey">
                    <span>{blog.author}</span>
                    <span>{blog.readTime} min read</span>
                  </div>
                  <div className="flex gap-2 flex-wrap mb-4">
                    {blog.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="bg-grey text-black text-xs px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={`/blog/${blog.id}`}
                    className="inline-block text-black font-medium hover:text-purple transition-colors"
                  >
                    Read More →
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <NoData message="No blogs found matching your search." />
        )}

        {/* Load More */}
        {filteredBlogs.length > 0 && (
          <LoadMore onClick={() => {}} />
        )}
      </div>
    </section>
  );
};

export default HomePage;

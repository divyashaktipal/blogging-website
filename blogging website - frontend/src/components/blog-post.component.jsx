const BlogPostCard = ({ blog, compact = false }) => {
  return (
    <div className={`rounded-lg overflow-hidden transition-all hover:shadow-lg ${
      compact ? 'bg-grey' : 'bg-white border border-grey'
    }`}>
      {!compact && (
        <div className="h-48 overflow-hidden bg-grey">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform"
          />
        </div>
      )}
      <div className={compact ? 'p-4' : 'p-4 md:p-6'}>
        <h3 className={`font-gelasio font-bold mb-2 line-clamp-2 ${
          compact ? 'text-lg' : 'text-xl md:text-2xl'
        }`}>
          {blog.title}
        </h3>
        {!compact && (
          <p className="text-dark-grey text-sm mb-3 line-clamp-2">
            {blog.description}
          </p>
        )}
        <div className={`flex items-center justify-between mb-3 text-xs text-dark-grey ${
          compact ? 'flex-col items-start gap-2' : ''
        }`}>
          <span>{blog.author}</span>
          <span className={compact ? 'hidden' : ''}>{blog.readTime} min read</span>
        </div>
        {blog.tags && (
          <div className="flex gap-2 flex-wrap mb-4">
            {blog.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="bg-grey/60 text-black text-xs px-2 py-1 rounded">
                {tag}
              </span>
            ))}
          </div>
        )}
        <a
          href={`/blog/${blog.id}`}
          className="text-black font-medium hover:text-purple transition-colors inline-block"
        >
          Read More →
        </a>
      </div>
    </div>
  );
};

export default BlogPostCard;

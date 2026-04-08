const NoBannerBlogPost = ({ blog }) => {
  return (
    <div className="py-4 border-b border-grey hover:translate-x-1 transition-transform cursor-pointer">
      <h3 className="font-gelasio text-lg md:text-xl font-bold mb-2 line-clamp-2">
        {blog.title}
      </h3>
      <p className="text-sm text-dark-grey mb-3 line-clamp-1">
        {blog.description}
      </p>
      <div className="flex items-center justify-between text-xs text-dark-grey">
        <div className="flex gap-4">
          <span>{blog.author}</span>
          <span>{blog.date}</span>
        </div>
        <span>{blog.readTime} min read</span>
      </div>
    </div>
  );
};

export default NoBannerBlogPost;

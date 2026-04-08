const BlogContent = ({ content, title }) => {
  return (
    <article className="max-w-3xl mx-auto">
      <h1 className="font-gelasio text-4xl md:text-5xl font-bold mb-8">
        {title}
      </h1>
      <div className="prose prose-lg max-w-none blog-page-content">
        {typeof content === 'string' ? (
          <div dangerouslySetInnerHTML={{ __html: content }} />
        ) : (
          content && Object.keys(content).map((key) => (
            content[key] && (
              <div key={key} className="mb-6">
                {content[key]}
              </div>
            )
          ))
        )}
      </div>
    </article>
  );
};

export default BlogContent;

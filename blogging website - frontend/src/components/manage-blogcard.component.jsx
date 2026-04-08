const ManageBlogCard = ({ blog, onEdit, onDelete }) => {
  const statusColor = {
    published: 'bg-green-100 text-green-700',
    draft: 'bg-yellow-100 text-yellow-700',
    archived: 'bg-grey text-dark-grey'
  };

  return (
    <div className="bg-white rounded-lg p-4 border border-grey hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-medium text-lg line-clamp-2">{blog.title}</h3>
        <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
          statusColor[blog.status] || 'bg-grey text-dark-grey'
        }`}>
          {blog.status}
        </span>
      </div>
      
      <p className="text-sm text-dark-grey mb-3 line-clamp-2">
        {blog.description}
      </p>

      <div className="flex items-center justify-between mb-4 text-xs text-dark-grey">
        <span>{blog.date}</span>
        <div className="space-x-4">
          <span>{blog.views} views</span>
          <span>{blog.likes} likes</span>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onEdit?.(blog.id)}
          className="flex-1 flex items-center justify-center gap-2 text-black hover:bg-grey py-2 rounded transition-colors"
        >
          <i className="fi fi-rr-pencil"></i>
          Edit
        </button>
        <button
          onClick={() => onDelete?.(blog.id)}
          className="flex-1 flex items-center justify-center gap-2 text-red hover:bg-red/10 py-2 rounded transition-colors"
        >
          <i className="fi fi-rr-trash"></i>
          Delete
        </button>
      </div>
    </div>
  );
};

export default ManageBlogCard;

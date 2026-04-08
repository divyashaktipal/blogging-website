const CommentCard = ({ comment, onReply }) => {
  return (
    <div className="border-t border-grey pt-6">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <img
            src={comment.author_image || 'https://via.placeholder.com/40x40?text=User'}
            alt={comment.author}
            className="w-10 h-10 rounded-full"
          />
          <div>
            <p className="font-medium">{comment.author}</p>
            <p className="text-xs text-dark-grey">{comment.date}</p>
          </div>
        </div>
        <button className="text-dark-grey hover:text-red">
          <i className="fi fi-rr-heart"></i>
        </button>
      </div>
      <p className="text-dark-grey mb-4 ml-13">{comment.text}</p>
      <button
        onClick={() => onReply?.(comment.id)}
        className="text-sm text-dark-grey hover:text-black font-medium ml-13"
      >
        Reply
      </button>
    </div>
  );
};

export default CommentCard;

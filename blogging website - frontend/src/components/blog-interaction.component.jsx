import { useState, useEffect } from 'react';

const BlogInteraction = ({ blogId, likes = 0, comments = 0, bookmarks = 0 }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);

  const handleLike = () => {
    if (!isLiked) {
      setLikeCount(likeCount + 1);
    } else {
      setLikeCount(likeCount - 1);
    }
    setIsLiked(!isLiked);
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  return (
    <div className="flex items-center gap-8 py-6 border-t border-b border-grey">
      <button
        onClick={handleLike}
        className={`flex items-center gap-2 text-lg transition-colors ${
          isLiked
            ? 'text-red'
            : 'text-dark-grey hover:text-red'
        }`}
      >
        <i className={`fi ${isLiked ? 'fi-ss-heart' : 'fi-rr-heart'}`}></i>
        <span className="text-sm">{likeCount}</span>
      </button>

      <button className="flex items-center gap-2 text-lg text-dark-grey hover:text-black transition-colors">
        <i className="fi fi-rr-comment-dots"></i>
        <span className="text-sm">{comments}</span>
      </button>

      <button
        onClick={handleBookmark}
        className={`flex items-center gap-2 text-lg transition-colors ${
          isBookmarked
            ? 'text-purple'
            : 'text-dark-grey hover:text-purple'
        }`}
      >
        <i className={`fi ${isBookmarked ? 'fi-ss-bookmark' : 'fi-rr-bookmark'}`}></i>
      </button>

      <button className="ml-auto text-dark-grey hover:text-black transition-colors">
        <i className="fi fi-rr-share text-lg"></i>
      </button>
    </div>
  );
};

export default BlogInteraction;

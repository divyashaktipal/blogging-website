import { useState } from 'react';
import CommentCard from './comment-card.component';
import CommentField from './comment-field.component';
import NoData from './nodata.component';

const Comments = ({ blogId, comments: initialComments = [] }) => {
  const [comments, setComments] = useState(initialComments);
  const [newComment, setNewComment] = useState('');

  const handleSubmit = async () => {
    if (!newComment.trim()) return;

    const comment = {
      id: Date.now(),
      author: 'Current User',
      date: new Date().toLocaleDateString(),
      text: newComment
    };
    
    setComments([...comments, comment]);
    setNewComment('');
  };

  const handleReply = (commentId) => {
    console.log('Reply to comment:', commentId);
  };

  return (
    <div className="mt-8">
      <h2 className="font-gelasio text-2xl font-bold mb-6">{comments.length} Comments</h2>
      <CommentField 
        value={newComment}
        onChange={(e) => setNewComment(e.target.value)}
        onSubmit={handleSubmit}
      />
      
      {comments.length > 0 ? (
        <div className="space-y-4">
          {comments.map((comment) => (
            <CommentCard 
              key={comment.id}
              comment={comment}
              onReply={handleReply}
            />
          ))}
        </div>
      ) : (
        <NoData message="No comments yet. Be the first to comment!" />
      )}
    </div>
  );
};

export default Comments;

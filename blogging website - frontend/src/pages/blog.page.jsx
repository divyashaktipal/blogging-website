import { useState, useEffect } from 'react';
import NoData from '../components/nodata.component';

const BlogPage = ({ blogId }) => {
  const [blog, setBlog] = useState({
    id: 1,
    title: 'Getting Started with React Hooks',
    author: 'John Doe',
    date: '2024-03-25',
    readTime: 6,
    image: 'https://via.placeholder.com/800x400?text=React+Hooks',
    content: `
      <h2>Introduction</h2>
      <p>React Hooks have revolutionized the way we write React components. In this comprehensive guide, we'll explore the fundamentals and advanced patterns of using hooks in your React applications.</p>
      
      <h2>What are Hooks?</h2>
      <p>Hooks are functions that allow you to "hook into" React features from function components. They let you use state and other React features without writing a class.</p>
      
      <h2>useState Hook</h2>
      <p>The useState hook is the most commonly used hook. It allows you to add state to functional components.</p>
      
      <h2>useEffect Hook</h2>
      <p>The useEffect hook lets you perform side effects in function components. It serves the same purpose as componentDidMount, componentDidUpdate, and componentWillUnmount combined.</p>
      
      <h2>Conclusion</h2>
      <p>Hooks provide a more direct API to the React concepts you already know. With hooks, you can write more reusable code and create better organized components.</p>
    `,
    tags: ['React', 'JavaScript', 'Hooks'],
    likes: 234,
    comments: 12,
    author_image: 'https://via.placeholder.com/48x48?text=Author'
  });

  const [comments, setComments] = useState([
    {
      id: 1,
      author: 'Alice',
      date: '2024-03-26',
      text: 'Great explanation! Really helped me understand hooks better.',
      likes: 5,
      replies: []
    },
    {
      id: 2,
      author: 'Bob',
      date: '2024-03-26',
      text: 'Thanks for the detailed walkthrough.',
      likes: 3,
      replies: []
    }
  ]);

  const [newComment, setNewComment] = useState('');
  const [isLiked, setIsLiked] = useState(false);

  return (
    <section className="h-cover bg-grey">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Blog Header */}
        <div className="bg-white rounded-lg overflow-hidden mb-8">
          <div className="h-96 overflow-hidden">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-8">
            <h1 className="font-gelasio text-4xl md:text-5xl font-bold mb-4">
              {blog.title}
            </h1>
            <div className="flex items-center justify-between mb-6 pb-6 border-b border-grey">
              <div className="flex items-center gap-4">
                <img
                  src={blog.author_image}
                  alt={blog.author}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-medium">{blog.author}</p>
                  <p className="text-sm text-dark-grey">{blog.date} • {blog.readTime} min read</p>
                </div>
              </div>
              <button
                onClick={() => setIsLiked(!isLiked)}
                className={`p-2 rounded-full transition-colors ${
                  isLiked
                    ? 'bg-red/10 text-red'
                    : 'bg-grey text-dark-grey hover:bg-dark-grey/10'
                }`}
              >
                <i className={`fi ${isLiked ? 'fi-ss-heart' : 'fi-rr-heart'}`}></i>
              </button>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {blog.tags.map((tag) => (
                <span key={tag} className="bg-grey px-3 py-1 rounded-full text-sm">
                  {tag}
                </span>
              ))}
            </div>

            {/* Content */}
            <div className="prose prose-sm max-w-none mb-8">
              <div dangerouslySetInnerHTML={{ __html: blog.content }} />
            </div>

            {/* Stats */}
            <div className="flex gap-8 py-6 border-t border-b border-grey mb-8">
              <div className="text-center">
                <p className="font-bold text-2xl">{blog.likes}</p>
                <p className="text-sm text-dark-grey">Likes</p>
              </div>
              <div className="text-center">
                <p className="font-bold text-2xl">{comments.length}</p>
                <p className="text-sm text-dark-grey">Comments</p>
              </div>
            </div>
          </div>
        </div>

        {/* Comments Section */}
        <div className="bg-white rounded-lg p-8">
          <h2 className="font-gelasio text-2xl font-bold mb-6">Comments</h2>

          {/* Add Comment */}
          <div className="mb-8">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Share your thoughts..."
              rows="4"
              className="w-full bg-grey px-4 py-3 rounded-lg border border-dark-grey/20 focus:border-purple outline-none mb-4"
            ></textarea>
            <button className="bg-black text-white px-6 py-2 rounded-lg hover:bg-opacity-80">
              Post Comment
            </button>
          </div>

          {/* Comments List */}
          {comments.length > 0 ? (
            <div className="space-y-6">
              {comments.map((comment) => (
                <div key={comment.id} className="border-t border-grey pt-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-medium">{comment.author}</p>
                      <p className="text-sm text-dark-grey">{comment.date}</p>
                    </div>
                    <button className="text-dark-grey hover:text-black">
                      <i className="fi fi-rr-heart"></i>
                    </button>
                  </div>
                  <p className="text-dark-grey mb-3">{comment.text}</p>
                  <button className="text-sm text-dark-grey hover:text-black">
                    Reply
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <NoData message="No comments yet. Be the first to comment!" />
          )}
        </div>
      </div>
    </section>
  );
};

export default BlogPage;

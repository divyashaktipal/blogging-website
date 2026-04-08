const CommentField = ({ value, onChange, onSubmit, placeholder = "Share your thoughts..." }) => {
  return (
    <div className="mb-8">
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows="4"
        className="w-full bg-grey px-4 py-3 rounded-lg border border-dark-grey/20 focus:border-purple focus:bg-white outline-none transition-all"
      ></textarea>
      <button
        onClick={onSubmit}
        className="mt-3 bg-black text-white px-6 py-2 rounded-lg hover:bg-opacity-80 font-medium transition-colors"
      >
        Post Comment
      </button>
    </div>
  );
};

export default CommentField;

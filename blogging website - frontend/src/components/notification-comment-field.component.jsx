const NotificationCommentField = ({ value, onChange, onSubmit }) => {
  return (
    <div className="mt-4 flex gap-3">
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Write a reply..."
        className="flex-1 bg-grey px-4 py-2 rounded-lg border border-dark-grey/20 focus:border-purple outline-none text-sm"
      />
      <button
        onClick={onSubmit}
        className="bg-black text-white px-6 py-2 rounded-lg hover:bg-opacity-80 text-sm font-medium transition-colors"
      >
        Reply
      </button>
    </div>
  );
};

export default NotificationCommentField;

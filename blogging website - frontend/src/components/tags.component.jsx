const Tags = ({ tags, selectedTag, onTagSelect }) => {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onTagSelect(null)}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
          !selectedTag
            ? 'bg-black text-white'
            : 'bg-grey text-black hover:bg-dark-grey/10'
        }`}
      >
        All
      </button>
      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() => onTagSelect(tag)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            selectedTag === tag
              ? 'bg-black text-white'
              : 'bg-grey text-black hover:bg-dark-grey/10'
          }`}
        >
          {tag}
        </button>
      ))}
    </div>
  );
};

export default Tags;

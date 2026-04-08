const Tools = ({ onImageUpload, onLinkInsert }) => {
  return (
    <div className="flex gap-4 p-4 border-b border-grey bg-grey rounded-t-lg">
      <button
        onClick={onImageUpload}
        className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white transition-colors"
        title="Upload image"
      >
        <i className="fi fi-rr-file-image"></i>
        <span className="text-sm">Image</span>
      </button>

      <button
        onClick={onLinkInsert}
        className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white transition-colors"
        title="Insert link"
      >
        <i className="fi fi-rr-link"></i>
        <span className="text-sm">Link</span>
      </button>

      <button
        className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white transition-colors"
        title="Insert code"
      >
        <i className="fi fi-rr-code"></i>
        <span className="text-sm">Code</span>
      </button>

      <button
        className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white transition-colors"
        title="Insert quote"
      >
        <i className="fi fi-rr-quote"></i>
        <span className="text-sm">Quote</span>
      </button>
    </div>
  );
};

export default Tools;

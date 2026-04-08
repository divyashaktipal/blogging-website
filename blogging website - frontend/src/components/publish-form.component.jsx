const PublishForm = ({ onPublish, onDraft }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 max-w-md w-full animate-slideUp">
        <h2 className="font-gelasio text-2xl font-bold mb-4">Publish Blog</h2>
        
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium mb-2">Blog Title</label>
            <input
              type="text"
              placeholder="Enter blog title"
              className="w-full bg-grey px-4 py-2 rounded-lg border border-dark-grey/20 focus:border-purple outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea
              placeholder="Brief description"
              rows="3"
              className="w-full bg-grey px-4 py-2 rounded-lg border border-dark-grey/20 focus:border-purple outline-none"
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Tags</label>
            <input
              type="text"
              placeholder="Add tags (comma separated)"
              className="w-full bg-grey px-4 py-2 rounded-lg border border-dark-grey/20 focus:border-purple outline-none"
            />
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={onDraft}
            className="flex-1 border border-black text-black py-2 rounded-lg hover:bg-black hover:text-white transition-colors"
          >
            Save Draft
          </button>
          <button
            onClick={onPublish}
            className="flex-1 bg-black text-white py-2 rounded-lg hover:bg-opacity-80 transition-colors"
          >
            Publish
          </button>
        </div>
      </div>
    </div>
  );
};

export default PublishForm;

import { lazy, Suspense } from 'react';
import Loader from '../components/loader.component';

const EditorPage = () => {
  return (
    <section className="h-cover">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="font-gelasio text-4xl mb-8">Create New Blog</h1>
        
        <div className="bg-grey p-8 rounded-lg">
          <div className="space-y-6">
            {/* Blog Title */}
            <div>
              <label className="block text-sm font-medium mb-2">Blog Title</label>
              <input
                type="text"
                placeholder="Enter blog title"
                className="w-full bg-white px-4 py-3 rounded-lg border border-dark-grey/20 focus:border-purple outline-none"
              />
            </div>

            {/* Blog Description */}
            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                placeholder="Write a brief description"
                rows="3"
                className="w-full bg-white px-4 py-3 rounded-lg border border-dark-grey/20 focus:border-purple outline-none"
              ></textarea>
            </div>

            {/* Featured Image */}
            <div>
              <label className="block text-sm font-medium mb-2">Featured Image</label>
              <div className="border-2 border-dashed border-dark-grey/30 rounded-lg p-8 text-center cursor-pointer hover:border-purple transition-colors">
                <i className="fi fi-rr-file-image text-4xl text-dark-grey mb-2 block"></i>
                <p className="text-dark-grey">Drag and drop or click to upload image</p>
              </div>
            </div>

            {/* Tags */}
            <div>
              <label className="block text-sm font-medium mb-2">Tags</label>
              <input
                type="text"
                placeholder="Add tags (comma separated)"
                className="w-full bg-white px-4 py-3 rounded-lg border border-dark-grey/20 focus:border-purple outline-none"
              />
            </div>

            {/* Editor */}
            <div>
              <label className="block text-sm font-medium mb-2">Content</label>
              <div className="bg-white rounded-lg p-6 border border-dark-grey/20 min-h-96">
                <div id="editorjs" className="prose prose-sm max-w-none"></div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 justify-end pt-4">
              <button className="px-6 py-3 border border-black text-black rounded-lg hover:bg-black hover:text-white transition-colors">
                Save Draft
              </button>
              <button className="px-6 py-3 bg-black text-white rounded-lg hover:bg-opacity-80 transition-colors">
                Publish
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EditorPage;

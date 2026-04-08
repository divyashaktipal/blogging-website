import EditorJS from '@editorjs/editorjs';
import Header from '@editorjs/header';
import List from '@editorjs/list';
import Quote from '@editorjs/quote';
import Code from '@editorjs/code';
import Embed from '@editorjs/embed';
import { useEffect, useRef } from 'react';

const BlogEditor = ({ initialData = null }) => {
  const editorRef = useRef(null);

  useEffect(() => {
    if (!editorRef.current) return;

    const editor = new EditorJS({
      holder: 'editorjs',
      onReady: () => {
        console.log('Editor initialized');
      },
      onChange: () => {
        console.log('Content changed');
      },
      tools: {
        header: Header,
        list: List,
        quote: Quote,
        code: Code,
        embed: Embed
      },
      data: initialData
    });

    editorRef.current = editor;

    return () => {
      if (editorRef.current?.destroy) {
        editorRef.current.destroy();
      }
    };
  }, [initialData]);

  const handleSave = async () => {
    if (editorRef.current) {
      const data = await editorRef.current.save();
      console.log('Saved data:', data);
      return data;
    }
  };

  return (
    <div className="bg-white rounded-lg p-6 border border-grey">
      <div id="editorjs" className="prose prose-lg max-w-none"></div>
      <button
        onClick={handleSave}
        className="mt-6 bg-black text-white px-6 py-2 rounded-lg hover:bg-opacity-80"
      >
        Save Content
      </button>
    </div>
  );
};

export default BlogEditor;

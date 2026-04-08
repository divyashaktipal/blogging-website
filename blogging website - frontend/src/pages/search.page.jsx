import { useParams } from 'react-router-dom';
import { useState } from 'react';
import InputBox from '../components/input.component';
import LoadMore from '../components/load-more.component';
import NoData from '../components/nodata.component';

const SearchPage = () => {
  const { query } = useParams();
  const [searchResults, setSearchResults] = useState([
    {
      id: 1,
      title: 'Understanding JavaScript',
      description: 'A comprehensive guide to JavaScript fundamentals.',
      author: 'John Doe',
      date: '2024-03-20',
      readTime: 7,
      tags: ['JavaScript', 'Basics']
    },
    {
      id: 2,
      title: 'JavaScript Advanced Concepts',
      description: 'Learn closures, promises, and async/await.',
      author: 'Jane Smith',
      date: '2024-03-21',
      readTime: 9,
      tags: ['JavaScript', 'Advanced']
    }
  ]);

  return (
    <section className="h-cover">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="font-gelasio text-4xl font-bold mb-2">
          Search Results for: <span className="text-purple">"{query}"</span>
        </h1>
        <p className="text-dark-grey mb-8">{searchResults.length} results found</p>

        {searchResults.length > 0 ? (
          <>
            <div className="space-y-6 mb-8">
              {searchResults.map((result) => (
                <div
                  key={result.id}
                  className="border border-grey rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <h2 className="font-gelasio text-2xl font-bold mb-2">
                    {result.title}
                  </h2>
                  <p className="text-dark-grey mb-4">{result.description}</p>
                  <div className="flex items-center justify-between mb-4 text-sm text-dark-grey">
                    <div>
                      <span>{result.author}</span>
                      <span className="mx-2">•</span>
                      <span>{result.date}</span>
                      <span className="mx-2">•</span>
                      <span>{result.readTime} min read</span>
                    </div>
                  </div>
                  <div className="flex gap-2 flex-wrap mb-4">
                    {result.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-grey text-black text-xs px-3 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={`/blog/${result.id}`}
                    className="inline-block text-black font-medium hover:text-purple"
                  >
                    Read More →
                  </a>
                </div>
              ))}
            </div>
            <LoadMore onClick={() => {}} />
          </>
        ) : (
          <NoData message={`No blogs found for "${query}". Try a different search.`} />
        )}
      </div>
    </section>
  );
};

export default SearchPage;

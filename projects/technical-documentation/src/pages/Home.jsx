import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTopics } from '../lib/supabase';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [topics, setTopics] = useState([]);

  useEffect(() => {
    setTopics(getTopics());
  }, []);

  const filteredTopics = topics.filter(
    (topic) =>
      topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container mx-auto p-8">
      <div className="flex flex-col items-center justify-center text-center mb-8">
        <h1 className="text-4xl font-bold mb-4">Welcome to our Documentation</h1>

        {/* Search */}
        <div className="w-full max-w-sm">
          <div className="relative">
            <input
              className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md pl-3 pr-28 py-2 focus:outline-none"
              placeholder="Search Documentation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              className="absolute top-1 right-1 flex items-center rounded bg-slate-800 py-1 px-2.5 text-white"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      {filteredTopics.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">No topics found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTopics.map((topic) => (
            <Link
              key={topic.id}
              to={`/topic/${topic.id}`}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all duration-300 block no-underline"
            >
              <h2 className="text-lg font-semibold mb-2 text-gray-900">{topic.title}</h2>
              <p className="text-gray-600 text-sm line-clamp-3">{topic.description}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

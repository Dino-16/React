import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getTopicById } from '../lib/supabase';

export default function Topic() {
  const { id } = useParams();
  const [topic, setTopic] = useState(null);

  useEffect(() => {
    setTopic(getTopicById(id));
  }, [id]);

  if (!topic) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-gray-400 text-lg mb-4">Topic not found.</p>
        <Link to="/" className="text-slate-700 hover:text-slate-900 underline">
          ← Back to home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-8">
      {/* Breadcrumb */}
      <nav className="mb-6">
        <Link to="/" className="text-slate-500 hover:text-slate-700 text-sm transition-colors">
          Home
        </Link>
        <span className="text-slate-400 mx-2">/</span>
        <span className="text-slate-800 text-sm font-medium">{topic.title}</span>
      </nav>

      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-900 mb-4">{topic.title}</h1>

      {/* Description */}
      <div className="prose max-w-none mb-6">
        <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{topic.description}</p>
      </div>

      {/* Category */}
      {topic.category && (
        <div className="mb-6">
          <span className="inline-block bg-slate-100 text-slate-700 text-sm font-medium px-3 py-1.5 rounded-full">
            {topic.category}
          </span>
        </div>
      )}

      {/* Code Block */}
      {topic.code && (
        <div>
          <div className="flex items-center justify-between bg-gray-800 rounded-t-lg px-4 py-2">
            <span className="text-gray-400 text-xs font-mono uppercase tracking-wider">Code</span>
            <button
              onClick={() => {
                navigator.clipboard.writeText(topic.code);
              }}
              className="text-gray-400 hover:text-white text-xs font-medium transition-colors cursor-pointer"
            >
              Copy
            </button>
          </div>
          <div className="bg-gray-900 rounded-b-lg p-4 overflow-x-auto">
            <pre className="text-green-400 text-sm font-mono whitespace-pre-wrap">
              <code>{topic.code}</code>
            </pre>
          </div>
        </div>
      )}

      {/* Comments */}
      {topic.comments && (
        <div className="mt-8 bg-amber-50 border border-amber-200 rounded-lg p-5">
          <h3 className="text-sm font-semibold text-amber-800 uppercase tracking-wider mb-2">Comments</h3>
          <p className="text-amber-900 text-sm leading-relaxed whitespace-pre-wrap">{topic.comments}</p>
        </div>
      )}
    </div>
  );
}

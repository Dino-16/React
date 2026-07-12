import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getTopics } from '../lib/supabase';

export default function LeftSidebar() {
  const [topics, setTopics] = useState([]);
  const location = useLocation();

  useEffect(() => {
    setTopics(getTopics());
  }, [location]);

  // Extract the topic id from the current URL path
  const currentTopicId = location.pathname.startsWith('/topic/')
    ? location.pathname.split('/topic/')[1]
    : null;

  return (
    <aside className="w-64 min-h-screen bg-gray-50 sticky top-0 [box-shadow:5px_0_15px_-3px_rgba(0,0,0,0.1)] p-6">
      <nav>
        <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">
          Topics
        </h2>

        {topics.length === 0 ? (
          <p className="text-sm text-gray-400">No topics yet.</p>
        ) : (
          <ul className="space-y-1 text-sm text-slate-600">
            {topics.map((topic) => (
              <li key={topic.id} className="list-none">
                <Link
                  to={`/topic/${topic.id}`}
                  className={`block px-3 py-2 rounded-md hover:bg-slate-200 hover:text-slate-900 cursor-pointer transition-all duration-200 no-underline ${
                    currentTopicId === String(topic.id)
                      ? 'bg-slate-200 text-slate-900 font-medium'
                      : 'text-slate-600'
                  }`}
                >
                  {topic.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </aside>
  );
}

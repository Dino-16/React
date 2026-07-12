import { useState, useEffect } from 'react';
import { getTopics, createTopic, updateTopic, deleteTopic } from '../lib/supabase';

export default function Topics() {
  const [topics, setTopics] = useState([]);
  const [formData, setFormData] = useState({ title: '', description: '', category: '', code: '', comments: '' });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    setTopics(getTopics());
  }, []);

  function handleSubmit(e) {
    e.preventDefault();

    if (editingId) {
      updateTopic(editingId, formData);
    } else {
      createTopic(formData);
    }

    setFormData({ title: '', description: '', category: '', code: '', comments: '' });
    setEditingId(null);
    setShowForm(false);
    setTopics(getTopics());
  }

  function handleDelete(id) {
    deleteTopic(id);
    setDeletingId(null);
    setTopics(getTopics());
  }

  function handleEdit(topic) {
    setFormData({
      title: topic.title,
      description: topic.description,
      category: topic.category || '',
      code: topic.code || '',
      comments: topic.comments || '',
    });
    setEditingId(topic.id);
    setShowForm(true);
  }

  function handleCancel() {
    setFormData({ title: '', description: '', category: '', code: '', comments: '' });
    setEditingId(null);
    setShowForm(false);
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Manage Topics</h1>
            <p className="text-gray-500 mt-1">Create, edit, and delete documentation topics.</p>
          </div>
          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              className="bg-slate-800 text-white px-5 py-2.5 rounded-lg hover:bg-slate-700 transition-colors duration-200 font-medium shadow-sm cursor-pointer"
            >
              + New Topic
            </button>
          )}
        </div>

        {/* Form */}
        {showForm && (
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              {editingId ? 'Edit Topic' : 'Create New Topic'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Title */}
              <div>
                <label htmlFor="topic-title" className="block text-sm font-medium text-gray-700 mb-1">
                  Title
                </label>
                <input
                  id="topic-title"
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Getting Started with React"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all"
                />
              </div>

              {/* Description */}
              <div>
                <label htmlFor="topic-description" className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  id="topic-description"
                  required
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="A brief description of this topic..."
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all resize-none"
                />
              </div>

              {/* Category */}
              <div>
                <label htmlFor="topic-category" className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <input
                  id="topic-category"
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="e.g. React, JavaScript, CSS"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all"
                />
              </div>

              {/* Code */}
              <div>
                <label htmlFor="topic-code" className="block text-sm font-medium text-gray-700 mb-1">
                  Code Snippet
                </label>
                <textarea
                  id="topic-code"
                  rows={8}
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  placeholder="Paste your code here..."
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm font-mono bg-gray-50 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all resize-none"
                />
              </div>

              {/* Code Preview */}
              {formData.code && (
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Code Preview</p>
                  <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                    <pre className="text-green-400 text-sm font-mono whitespace-pre-wrap">
                      <code>{formData.code}</code>
                    </pre>
                  </div>
                </div>
              )}

              {/* Comments */}
              <div>
                <label htmlFor="topic-comments" className="block text-sm font-medium text-gray-700 mb-1">
                  Comments
                </label>
                <textarea
                  id="topic-comments"
                  rows={3}
                  value={formData.comments}
                  onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                  placeholder="Add any notes or comments..."
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all resize-none"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="bg-slate-800 text-white px-6 py-2.5 rounded-lg hover:bg-slate-700 transition-colors duration-200 font-medium shadow-sm cursor-pointer"
                >
                  {editingId ? 'Update Topic' : 'Create Topic'}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="bg-gray-200 text-gray-700 px-6 py-2.5 rounded-lg hover:bg-gray-300 transition-colors duration-200 font-medium cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Topics List */}
        {topics.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
            <p className="text-gray-400 text-lg">No topics yet.</p>
            <p className="text-gray-400 text-sm mt-1">Click &quot;+ New Topic&quot; to create one.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {topics.map((topic) => (
              <div
                key={topic.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 mr-4">
                    <h3 className="text-lg font-semibold text-gray-900">{topic.title}</h3>
                    <p className="text-gray-500 text-sm mt-1 line-clamp-2">{topic.description}</p>

                    {topic.category && (
                      <span className="inline-block mt-2 bg-slate-100 text-slate-700 text-xs font-medium px-2.5 py-1 rounded-full">
                        {topic.category}
                      </span>
                    )}

                    {topic.code && (
                      <div className="mt-3 bg-gray-900 rounded-lg p-3 overflow-x-auto">
                        <pre className="text-green-400 text-xs font-mono whitespace-pre-wrap">
                          <code>{topic.code}</code>
                        </pre>
                      </div>
                    )}

                    {topic.comments && (
                      <p className="text-gray-400 text-xs mt-2 italic line-clamp-2">{topic.comments}</p>
                    )}
                  </div>

                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => handleEdit(topic)}
                      className="bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors duration-200 cursor-pointer"
                    >
                      Edit
                    </button>
                    {deletingId === topic.id ? (
                      <>
                        <button
                          onClick={() => handleDelete(topic.id)}
                          className="bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors duration-200 cursor-pointer"
                        >
                          Confirm?
                        </button>
                        <button
                          onClick={() => setDeletingId(null)}
                          className="bg-gray-200 text-gray-600 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors duration-200 cursor-pointer"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => setDeletingId(topic.id)}
                        className="bg-red-50 text-red-600 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors duration-200 cursor-pointer"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

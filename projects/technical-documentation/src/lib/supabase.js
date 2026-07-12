// Local storage key
const STORAGE_KEY = 'dinodocs_topics';

// Get all topics from localStorage
export function getTopics() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

// Get a single topic by ID
export function getTopicById(id) {
  const topics = getTopics();
  return topics.find((topic) => topic.id === id) || null;
}

// Create a new topic
export function createTopic({ title, description, category, code, comments }) {
  const topics = getTopics();
  const newTopic = {
    id: crypto.randomUUID(),
    title,
    description,
    category: category || '',
    code: code || '',
    comments: comments || '',
    created_at: new Date().toISOString(),
  };
  topics.unshift(newTopic);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(topics));
  return newTopic;
}

// Update an existing topic
export function updateTopic(id, { title, description, category, code, comments }) {
  const topics = getTopics();
  const index = topics.findIndex((topic) => topic.id === id);
  if (index === -1) return null;

  topics[index] = {
    ...topics[index],
    title,
    description,
    category: category || '',
    code: code || '',
    comments: comments || '',
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(topics));
  return topics[index];
}

// Delete a topic
export function deleteTopic(id) {
  const topics = getTopics();
  const filtered = topics.filter((topic) => topic.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return true;
}

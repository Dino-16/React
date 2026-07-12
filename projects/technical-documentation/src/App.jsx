import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Topic from './pages/Topic'
import LeftSidebar from './components/LeftSidebar'
import Topics from './admin/Topics'

function App() {
  return (
    <>
      <Header />

      <div className="flex">
        <LeftSidebar />
        <main className="flex-1 p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/topic/:id" element={<Topic />} />
            <Route path="/admin/topics" element={<Topics />} />
          </Routes>
        </main>
      </div>
    </>
  )
}

export default App

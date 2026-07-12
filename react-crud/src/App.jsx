import { useState, useEffect } from "react"

function App() {
  const [posts, setPosts] = useState([])
  const [error, setError] = useState("")

  const getPosts = async () => {
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts")
      const data = await response.json()

      if(!response.ok) {
        throw new Error("Failed to catch data")
      }

      const latestPosts = data.slice(-5);
      setPosts(latestPosts)
    } catch(err) {
      setError(err.message)
    }
  }

  const createPost = async () => {
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: "New Post",
          body: "This is content",
          userid: 1,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to create post")
      }

      const data = await response.json()
      setPosts((prevPosts) => [...prevPosts, data])
    } catch (err) {
      setError(err.message)
    }
  }

  const updatePost = async (id) => {
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: "Updated Post",
          body: "updated content",
          userid: 1,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to update post")
      }

      const data = await response.json()

      setPosts((prevPosts) =>
        prevPosts.map((post) => (post.id === id ? data : post))
      )
    } catch (err) {
      setError(err.message)
    }
  }

  const deletePost = async (id) => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
      method: "DELETE"
    })

    setPosts(posts.filter(post => post.id !== id));
  }

  useEffect(() => {
    getPosts()
  }, [])

  return (
    <>
    <button onClick={createPost}>Add Post</button>
    {
      error && <p>{error}</p>
    }
    {
      posts.map(post => {
        return <h3 key={post.id}>{post.title} <button onClick={() => {updatePost(post.id)}}>update</button><button onClick={() => {deletePost(post.id)}}>delete</button></h3>
      })
    }
    </>
  )
}

export default App

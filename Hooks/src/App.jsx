import { useState, useEffect } from 'react'
function App() {

  const [users, setUser] = useState([{name: "john"}]);

  useEffect(() => {
    setUser((prevUser) => [
      ...prevUser,
      
    ])
  })

  return (
    <>
      <ul>{users.map((user, index) => {
        <li key={index}>
            {user.name}
        </li>
      })}</ul>
    </>
  )
}

export default App

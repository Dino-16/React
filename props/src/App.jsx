import Student from './Student.jsx';

function App() {

  return (
    <>
      <Student name="Mae" age={21} isStudent={true} />
      <Student name="John" age={30} isStudent={false} />
      <Student name="Jay" age={21} isStudent={true} />
      <Student />
    </>
  )
}

export default App

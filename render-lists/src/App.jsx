import List from './List.jsx';

function App() {

  const fruits = [{id: 1, name:"apple", calories: "haha"}, 
                  {id: 2, name:"orange", calories: 105}, 
                  {id: 3,name:"banana", calories: 50}];

  
  const vegetables = [{id: 4, name:"potato", calories: 195}, 
                  {id: 5, name:"kangkong", calories: 15}, 
                  {id: 6,name:"mais", calories: 60}];

  return (
    <>
        {vegetables.length > 0 && <List items={vegetables} category="Vegetables" />}
        {fruits.length > 0 ?<List items={fruits} category="Fruits" /> : null}
    </>
  )
}

export default App

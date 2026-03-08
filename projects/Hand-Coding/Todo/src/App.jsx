import supabase from './supabase-client';
import { useState, useEffect } from 'react';
import './App.css';


function App() {
  const [todoList, setTodoList] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const { data, error } = await supabase
      .from("TodoList")
      .select("*");

    if (error) {
      console.log("Error Fetching", error);
    } else {
      setTodoList(data);
    }
  }

  const addTodo = async () => {
    const newTodoData = {
      name: newTodo,
      isCompleted: false,
    };

    const { data, error } = await supabase
      .from("TodoList")
      .insert([newTodoData])
      .select()
      .single();

    if (error) {
      console.log("Error adding todo: ", error);
    } else {
      setTodoList((prev) => [...prev, data]);
      setNewTodo("");
    }
  };

  const completeTask = async (id, isCompleted) => {
    const { error } = await supabase
      .from("TodoList")
      .update({ isCompleted: !isCompleted })
      .eq("id", id)

    if (error) {
      console.log(error);
    } else {
      const updateTodoList = todoList.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !isCompleted } : todo
      );
      setTodoList(updateTodoList);
    }
  }

  const deleteTask = async (id) => {
    const { error } = await supabase
      .from("TodoList")
      .delete()
      .eq("id", id)

    if (error) {
      console.log(error);
    } else {
      const updateTodoList = todoList.filter((todo) => todo.id !== id);
      setTodoList(updateTodoList);
    }
  }

  return (
    <div className="todo-app">
      <h1 className="todo-title">📝 Todo</h1>
      <div className="todo-input-wrapper">
        <input
          className="todo-input"
          type="text"
          placeholder="What needs to be done?"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && newTodo.trim() && addTodo()}
        />
        <button className="btn btn-add" onClick={addTodo}>Add</button>
      </div>

      <ul className="todo-list">
        {todoList.map((todo) => (
          <li key={todo.id} className={`todo-item ${todo.isCompleted ? "completed" : ""}`}>
            <p className="todo-name">{todo.name}</p>
            <div className="todo-actions">
              <button
                className={`btn ${todo.isCompleted ? "btn-undo" : "btn-complete"}`}
                onClick={() => completeTask(todo.id, todo.isCompleted)}
              >
                {todo.isCompleted ? "Undo" : "Complete"}
              </button>
              <button
                className="btn btn-delete"
                onClick={() => deleteTask(todo.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {todoList.length === 0 && (
        <p className="empty-state">No todos yet. Add one above! 🚀</p>
      )}
    </div>
  )
}

export default App

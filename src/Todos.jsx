import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import "./Todos.css";

export default function Todos() {
  let [todos, setTodos] = useState([{ task: "Simple task", id: uuidv4() ,isDone:false}]);
  let [newTodo, setNewTodo] = useState("");
  let [filter, setFilter] = useState("all");
  let [editingId, setEditingId] = useState(null);
  let [editText, setEditText] = useState("");

  function addNewTodo() {
    if (newTodo.trim() === "") return;
    setTodos((prevTodos) => {
      return [...prevTodos, { task: newTodo, id: uuidv4(), isDone: false }];
    });
    setNewTodo("");
  }
  function updateTodoValue(event) {
    setNewTodo(event.target.value);
  }
  
  function handleKeyPress(event) {
    if (event.key === "Enter") {
      addNewTodo();
    }
  }
  
  function deleteTodo(id) {
    setTodos((prevTodos) => prevTodos.filter((todos) => todos.id != id));
  }
  
  function clearCompleted() {
    setTodos((prevTodos) => prevTodos.filter((todo) => !todo.isDone));
  }
  
  function startEdit(id, currentTask) {
    setEditingId(id);
    setEditText(currentTask);
  }
  
  function saveEdit(id) {
    if (editText.trim() === "") return;
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, task: editText } : todo
      )
    );
    setEditingId(null);
    setEditText("");
  }
  
  function cancelEdit() {
    setEditingId(null);
    setEditText("");
  }

  function uppercaseAll() {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => {
        return {
          ...todo,
          task: todo.task.toUpperCase(),
        };
      })
    );
  }

  function upperCaseOne(id) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => {

        if(todo.id ===id){
            return {
          ...todo,
          task: todo.task.toUpperCase(),
        };
        }
        else{
            return todo;
        }
        
      })
    );
  }

  function isDone(id){
    setTodos((prevTodos) =>
      prevTodos.map((todo) => {
        if(todo.id === id){
          return {
            ...todo,
            isDone: !todo.isDone,
          };
        }
        else{
          return todo;
        }
      })
    );
  }

  function isDoneAll(){
    setTodos((prevTodos) =>
      prevTodos.map((todo) => {
        return {
          ...todo,
          isDone:true,
        };
      })
    );

  }
  
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.isDone;
    if (filter === "completed") return todo.isDone;
    return true;
  });
  
  const activeCount = todos.filter((todo) => !todo.isDone).length;
  const completedCount = todos.filter((todo) => todo.isDone).length;

  return (
    <div className="todo-container">
      <div className="todo-app">
        <h1 className="app-title">
          <span className="title-icon">✓</span> My Todo List
        </h1>
        
        <div className="input-section">
          <input
            type="text"
            className="todo-input"
            placeholder="What needs to be done?"
            value={newTodo}
            onChange={updateTodoValue}
            onKeyPress={handleKeyPress}
          />
          <button className="btn btn-add" onClick={() => addNewTodo()}>
            <span>+</span> Add
          </button>
        </div>

        <div className="stats-bar">
          <div className="stats-item">
            <span className="stats-number">{todos.length}</span>
            <span className="stats-label">Total</span>
          </div>
          <div className="stats-item">
            <span className="stats-number active">{activeCount}</span>
            <span className="stats-label">Active</span>
          </div>
          <div className="stats-item">
            <span className="stats-number completed">{completedCount}</span>
            <span className="stats-label">Completed</span>
          </div>
        </div>

        <div className="filter-section">
          <button 
            className={`filter-btn ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filter === "active" ? "active" : ""}`}
            onClick={() => setFilter("active")}
          >
            Active
          </button>
          <button 
            className={`filter-btn ${filter === "completed" ? "active" : ""}`}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
        </div>

        <ul className="todo-list">
          {filteredTodos.map((todo) => (
            <li key={todo.id} className={`todo-item ${todo.isDone ? "done" : ""}`}>
              <div className="todo-content">
                <input
                  type="checkbox"
                  className="todo-checkbox"
                  checked={todo.isDone}
                  onChange={() => isDone(todo.id)}
                />
                
                {editingId === todo.id ? (
                  <input
                    type="text"
                    className="edit-input"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && saveEdit(todo.id)}
                    autoFocus
                  />
                ) : (
                  <span className="todo-text">{todo.task}</span>
                )}
              </div>
              
              <div className="todo-actions">
                {editingId === todo.id ? (
                  <>
                    <button className="btn btn-save" onClick={() => saveEdit(todo.id)}>
                      ✓
                    </button>
                    <button className="btn btn-cancel" onClick={cancelEdit}>
                      ✕
                    </button>
                  </>
                ) : (
                  <>
                    <button 
                      className="btn btn-edit" 
                      onClick={() => startEdit(todo.id, todo.task)}
                      title="Edit"
                    >
                      ✎
                    </button>
                    <button 
                      className="btn btn-uppercase" 
                      onClick={() => upperCaseOne(todo.id)}
                      title="Uppercase"
                    >
                      AA
                    </button>
                    <button 
                      className="btn btn-delete" 
                      onClick={() => deleteTodo(todo.id)}
                      title="Delete"
                    >
                      🗑
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
        
        {todos.length === 0 && (
          <div className="empty-state">
            <p>No tasks yet. Add one to get started! 🚀</p>
          </div>
        )}

        <div className="bulk-actions">
          <button className="btn btn-secondary" onClick={uppercaseAll}>
            Uppercase All
          </button>
          <button className="btn btn-secondary" onClick={isDoneAll}>
            Mark All Done
          </button>
          {completedCount > 0 && (
            <button className="btn btn-danger" onClick={clearCompleted}>
              Clear Completed
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

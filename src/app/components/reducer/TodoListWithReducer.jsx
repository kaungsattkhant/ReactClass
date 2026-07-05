"use client";

import { useReducer, useState } from "react";

export function todoReducer(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      return [...state, action.payload];
    case "DELETE_TODO":
      return state.filter((todo) => todo.id !== action.payload.id);
    case "UPDATE_TODO":
      return state.map((todo) =>
        todo.id === action.payload.id ? action.payload : todo,
      );
    default:
      return state;
  }
}
const initialTodos = [
  {
    id: 1,
    title: "Todo-1",
  },
  {
    id: 2,
    title: "Todo-2",
  },
  {
    id: 3,
    title: "Todo-3",
  },
];
function TodoItem({ todo, onDelete, onUpdate }) {
  const [isEditing, setEditing] = useState(false);
  const [todoText, setTodoText] = useState(todo.title);
  const onUpdateHandler = () => {
    setEditing(!isEditing);
    if (isEditing) {
      console.log("Update todo", todoText);
        const onUpdateTodo = {
          ...todo,
          title: todoText,
        };
        onUpdate(onUpdateTodo);
    }
  };
  return (
    <div>
      {isEditing ? (
        <input
          type="text"
          value={todoText}
          onChange={(e) => setTodoText(e.target.value)}
        />
      ) : (
        todo.title
      )}
      &nbsp;
      <button type={"button"} onClick={() => onDelete(todo)}>
        Delete
      </button>
      &nbsp;
      <button type={"button"} onClick={onUpdateHandler}>
        {!isEditing ? "Edit" : "Update"}
      </button>
    </div>
  );
}
function TodoList({ todos, onTodoDelete, onTodoUpdate }) {
  return (
    <div>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onTodoDelete}
          onUpdate={onTodoUpdate}
        />
      ))}
    </div>
  );
}
let id = 4;
function uniqueId() {
  return id++;
}
function TodoEntry({ onAdd }) {
  const [todoText, setTodoText] = useState("");
  const onChange = (e) => {
    setTodoText(e.target.value);
  };
  const addHandler = () => {
    console.log("Text on change", todoText);

    let todo = {
      id: uniqueId(),
      title: todoText,
    };
    onAdd(todo);
    setTodoText("");
  };
  return (
    <>
      New Item &nbsp;
      <input type="text" value={todoText} onChange={onChange} />
      &nbsp;
      <button type={"button"} onClick={() => addHandler()}>
        Add
      </button>
    </>
  );
}
function TodoCount({count}){
    return (
        <div> 
            Todo Count is - {count}
        </div>
    )
}
export default function TodoListWithReducer() {
  const [todos, dispatch] = useReducer(todoReducer, initialTodos);
  const onDeleteHandler = (todo) => {
    dispatch({
      type: "DELETE_TODO",
      payload: todo,
    });
  };
  const onAddHandler = (todo) => {
    console.log("on add work");
    dispatch({
      type: "ADD_TODO",
      payload: todo,
    });
  };
  const onUpdateHandler = (todo) => {
    dispatch({
      type: "UPDATE_TODO",
      payload: todo,
    });
  };
  return (
    <div>
      <h1>Todo List </h1>
      <TodoCount count={todos.length} />
      <TodoEntry onAdd={onAddHandler} />
      <TodoList
        todos={todos}
        onTodoDelete={onDeleteHandler}
        onTodoUpdate={onUpdateHandler}
      />
    </div>
  );
}

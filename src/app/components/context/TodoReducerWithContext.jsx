'use client'
import { useReducer, useState ,useContext } from "react";
import {todoReducer} from "../reducer/TodoListWithReducer";
import { TodoContext, TodoDispatchContext } from "./TodoContext";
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
let id = 4;
function uniqueId() {
  return id++;
}
function TodoEntry() {
    const dispatch = useContext(TodoDispatchContext);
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
   dispatch({
    type : "ADD_TODO",
    payload: todo,
   });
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
function TodoItem({ todo}) {
 const dispatch = useContext(TodoDispatchContext);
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
        dispatch({
            type : "UPDATE_TODO",
            payload : onUpdateTodo,
        })
    }
  };
  const onDeleteHandler = (todo) => {
    dispatch({
        type : "DELETE_TODO",
        payload : todo,
    });
  }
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
      <button type={"button"} 
      onClick={() => onDeleteHandler(todo)}
      >
        Delete
      </button>
      &nbsp;
      <button type={"button"}
       onClick={onUpdateHandler}
       >
        {!isEditing ? "Edit" : "Update"}
      </button>
    </div>
  );
}
function TodoList({ todos}) {
  return (
    <div>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
        //   onDelete={onTodoDelete}
        //   onUpdate={onTodoUpdate}
        />
      ))}
    </div>
  );
}
export default function TodoReducerWithContext(){
    const [todos,dispatch]=useReducer(todoReducer,initialTodos);
    return (
        <div>
            <h1>Todo Reducer With Context</h1>
            <TodoContext.Provider value={todos}>
                <TodoDispatchContext.Provider value={dispatch}>
                    <TodoEntry />
                    <TodoList todos={todos}/>
                </TodoDispatchContext.Provider>
            </TodoContext.Provider>
        </div>
    )
}
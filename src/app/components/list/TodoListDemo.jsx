function Todo({todo}){
    return (
      <div>
        {todo.title}
        <button type="button">Delete</button>
      </div>
    );
}
function TodoList({ todos }) {
  return (
    <div>
      <h1>Todo List</h1>
      <ul>
        {todos.map((todo, index) => <Todo key={todo.id} todo={todo} />)}
      </ul>
    </div>
  );
}
let todos = [
  {
    id: 1,
    title: "delectus aut autem",
  },
  {
    id: 2,
    title: "quis ut nam facilis et officia qui",
    completed: false,
  },
  {
    id: 3,
    title: "fugiat veniam minus",
    completed: false,
  },
  {
    id: 4,
    title: "et porro tempora",
    completed: true,
  },
  {
    id: 5,
    title: "title-2",
    completed: true,
  },
];
export default function TodoListDemo() {
  return (
    <div>
      <TodoList todos={todos} />
    </div>
  );
}

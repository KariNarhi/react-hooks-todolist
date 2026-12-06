import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import "./App.css";

interface TodoItem {
  text: string;
  isCompleted: boolean;
}

interface TodoProps {
  todo: TodoItem;
  index: number;
  completeTodo: (index: number) => void;
  removeTodo: (index: number) => void;
}

interface TodoFormProps {
  addTodo: (text: string) => void;
}

function Todo({ todo, index, completeTodo, removeTodo }: TodoProps) {
  return (
    <div className={"vc-item todo" + (todo.isCompleted ? " is-active" : "")}>
      <span className="vc-item-title">{todo.text}</span>
      <button
        className={"btn btn-clear" + (todo.isCompleted ? " is-active" : "")}
        aria-pressed={todo.isCompleted}
        onClick={() => completeTodo(index)}
      >
        Complete
      </button>
      <button className="btn btn-danger-ghost" onClick={() => removeTodo(index)}>
        x
      </button>
    </div>
  );
}

function TodoForm({ addTodo }: TodoFormProps) {
  const [value, setValue] = useState("");

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!value) return;
    addTodo(value);
    setValue("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="form-control app-input"
        aria-label="Add todo"
        value={value}
        placeholder="Add Todo..."
        onChange={(e: ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}
      />
      <button type="submit" className="btn btn-suggest">
        Add
      </button>
    </form>
  );
}

function App() {
  const [todos, setTodos] = useState<TodoItem[]>([
    {
      text: "Learn about React",
      isCompleted: false
    },
    {
      text: "Meet friend for lunch",
      isCompleted: false
    },
    {
      text: "Build really cool todo app",
      isCompleted: false
    }
  ]);

  const addTodo = (text: string) => {
    const newTodos = [...todos, { text, isCompleted: false }];
    setTodos(newTodos);
  };

  const completeTodo = (index: number) => {
    const newTodos = todos.map((t, i) =>
      i === index ? { ...t, isCompleted: !t.isCompleted } : t
    );
    setTodos(newTodos);
  };

  const removeTodo = (index: number) => {
    const newTodos = [...todos];
    newTodos.splice(index, 1);
    setTodos(newTodos);
  };

  return (
    <main className="vc-container todo-app">
      <h1 className="app-title text-center">Vice City To-Dos</h1>
      <section className="vc-panel">
        {todos.map((todo, index) => (
          <Todo
            key={index}
            index={index}
            todo={todo}
            completeTodo={completeTodo}
            removeTodo={removeTodo}
          />
        ))}
        <TodoForm addTodo={addTodo} />
      </section>
    </main>
  );
}

export default App;

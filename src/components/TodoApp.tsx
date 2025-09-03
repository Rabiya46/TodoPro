import { useState } from "react";
import Card from "./Card";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";

export interface Todo {
  id: string;
  value: string;
  done: boolean;
}

const TodoApp = () => {
  const [todos, setTodos] = useState<Todo[]>([]);

  const addTodo = (value: string) => {
    const newTodo: Todo = { id: crypto.randomUUID(), value, done: false };

    setTodos((prev) => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  return (
    <div>
      <Card>
        <h1>Todo list</h1>

        <TodoForm onAddTodo={addTodo} />
        <TodoList todos={todos} onToggle={toggleTodo} />
      </Card>
    </div>
  );
};

export default TodoApp;

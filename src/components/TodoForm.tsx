import { useState, type ChangeEvent, type FormEvent } from "react";

type Props = {
  onAddTodo: (value: string) => void;
};

const TodoForm = ({ onAddTodo }: Props) => {
  const [title, setTitle] = useState<string>("");

  const changeHandler = (e: ChangeEvent<HTMLInputElement>) =>
    setTitle(e.target.value);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();

    const value = title.trim();

    if (!value) return;

    onAddTodo(value);

    setTitle("");
  };

  return (
    <form onSubmit={onSubmit}>
      <label htmlFor="navod">Новая задача:</label>

      <input type="text" id="navod" value={title} onChange={changeHandler} />

      <button type="submit">Add</button>
    </form>
  );
};

export default TodoForm;

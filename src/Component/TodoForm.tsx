import { useState } from "react";
import { useTodoStore } from "../store/todoStore";

export default function TodoForm() {
  const addTodo = useTodoStore((s) => s.addTodo);
  const [title, setTitle] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTodo(title.trim());
    setTitle(""); // เคลียร์ input
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={handleChange}
        placeholder="เพิ่มงานใหม่..."
      />
      <button type="submit">เพิ่ม</button>
    </form>
  );
}
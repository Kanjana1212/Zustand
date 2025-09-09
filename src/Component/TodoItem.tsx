import { useTodoStore } from "../store/todoStore";

interface Props {
  id: number;
  title: string;
}

export default function TodoItem({ id, title }: Props) {
  const removeTodo = useTodoStore((s) => s.removeTodo);

  return (
    <li>
      {title}
      <button onClick={() => removeTodo(id)}>ลบ</button>
    </li>
  );
}
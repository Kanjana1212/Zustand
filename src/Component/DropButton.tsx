import { useCourseStore } from "../store/courseStore";

interface Props {
  id: number;
}

export default function DropButton({ id }: Props) {
  const dropCourse = useCourseStore((s) => s.dropCourse);
  return <button onClick={() => dropCourse(id)}>ถอน</button>;
}
// components/CourseDrop.tsx
import { useCourseStore } from "../store/courseStore";

interface Props {
  id: number;
}

export default function CourseDrop({ id }: Props) {
  const dropCourse = useCourseStore((s) => s.dropCourse);

  return (
    <button
      onClick={() => dropCourse(id)}
      style={{ marginLeft: "10px" }}
    >
      Drop
    </button>
  );
}

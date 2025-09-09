import { useCourseStore } from "../store/courseStore";
import DropButton from "./CourseDrop";
import { useMemo } from "react";

export default function CourseList() {
  const coursesRaw = useCourseStore((s) => s.courses);

  const courses = useMemo(() => coursesRaw.filter(c => !c.dropped), [coursesRaw]);

  const gpa = useMemo(() => {
    if (courses.length === 0) return 0;
    const totalCredits = courses.reduce((sum, c) => sum + c.credit, 0);
    const totalPoints = courses.reduce((sum, c) => sum + c.credit * c.grade, 0);
    return totalCredits > 0 ? totalPoints / totalCredits : 0;
  }, [courses]);

  return (
    <div>
      <h3>รายวิชาที่ลงทะเบียน</h3>
      <ul>
        {courses.map((c) => (
          <li key={c.id}>
            {c.code} - {c.nameTh} ({c.credit} หน่วยกิต) | {c.teacher} | เกรด: {c.grade}
            <DropButton id={c.id} />
          </li>
        ))}
      </ul>
      <p>GPA: {gpa.toFixed(2)}</p>
    </div>
  );
}
import { useState } from "react";
import { useCourseStore } from "../store/courseStore";

export default function CourseForm() {
  const addCourse = useCourseStore((s) => s.addCourse);
  const [form, setForm] = useState({
    code: "",
    nameTh: "",
    nameEn: "",
    credit: 0,
    teacher: "",
    grade: 0,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "credit" || name === "grade" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    addCourse(form);
    setForm({
      code: "",
      nameTh: "",
      nameEn: "",
      credit: 0,
      teacher: "",
      grade: 0,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="code" value={form.code} onChange={handleChange} placeholder="รหัสวิชา" />
      <input name="nameTh" value={form.nameTh} onChange={handleChange} placeholder="ชื่อวิชา (ไทย)" />
      <input name="nameEn" value={form.nameEn} onChange={handleChange} placeholder="ชื่อวิชา (Eng)" />
      <input name="credit" type="number" value={form.credit} onChange={handleChange} placeholder="หน่วยกิต" />
      <input name="teacher" value={form.teacher} onChange={handleChange} placeholder="อาจารย์ผู้สอน" />
      <input name="grade" type="number" step="0.5" value={form.grade} onChange={handleChange} placeholder="เกรด (ตัวเลข)" />
      <button type="submit">เพิ่มรายวิชา</button>
    </form>
  );
}

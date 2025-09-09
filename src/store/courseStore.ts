// store/courseStore.ts
import { create } from "zustand";

export interface Course {
  id: number;
  code: string;
  nameTh: string;
  nameEn: string;
  credit: number;
  teacher: string;
  grade: number; // A=4, B+=3.5, B=3, ...
  dropped: boolean;
}

interface CourseStore {
  courses: Course[];
  addCourse: (course: Omit<Course, "id" | "dropped">) => void;
  dropCourse: (id: number) => void;
}

export const useCourseStore = create<CourseStore>((set) => ({
  courses: [],
  addCourse: (course) =>
    set((state) => ({
      courses: [
        ...state.courses,
        { ...course, id: Date.now(), dropped: false },
      ],
    })),
  dropCourse: (id) =>
    set((state) => ({
      courses: state.courses.map((c) =>
        c.id === id ? { ...c, dropped: true } : c
      ),
    })),
}));

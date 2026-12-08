import { courses, type Course } from "./courses";

// The only way components read courses. Payload replaces the inside of these functions in step 9.
export function getCourses(): Course[] {
  return courses;
}

export function getCourse(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}

import React from "react";
import CourseCard from "./CourseCard";

export default function CourseList({ courses, onView }) {
  if (!courses || courses.length === 0) {
    return <p style={{textAlign:"center", color:"#6b7280", marginTop:20}}>No courses found.</p>;
  }
  return (
    <section className="course-grid" aria-live="polite">
      {courses.map(c => <CourseCard key={c.id} course={c} onView={onView} />)}
    </section>
  );
}

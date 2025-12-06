import React from "react";

export default function CourseCard({ course, onView }) {
  return (
    <article className="course-card" aria-labelledby={`c-${course.id}`}>
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:12}}>
        <div>
          <div className="course-title" id={`c-${course.id}`}>{course.name}</div>
          <div className="meta-row" style={{marginTop:6}}>
            <span className="badge">{course.category}</span>
            <div>Level:<strong style={{marginLeft:6}}>{course.level}</strong></div>
            <div>Duration:<strong style={{marginLeft:6}}>{course.duration}</strong></div>
          </div>
        </div>
      </div>

      <div style={{display:"flex", justifyContent:"flex-end", marginTop:12}}>
        <button className="view-btn" onClick={() => onView(course)}>View</button>
      </div>
    </article>
  );
}

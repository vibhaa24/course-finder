import React, { useMemo, useState } from "react";
import Header from "./components/Header";
import QuoteBanner from "./components/QuoteBanner";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import CourseList from "./components/CourseList";
import Modal from "./components/Modal";
import coursesData from "./data/courses";

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return coursesData.filter(c => {
      if (category !== "All" && c.category !== category) return false;
      if (!q) return true;
      return c.name.toLowerCase().includes(q) || c.category.toLowerCase().includes(q);
    });
  }, [query, category]);

  return (
    <div className="app-container">
      <Header />
      <QuoteBanner />
      <SearchBar query={query} setQuery={setQuery} />
      <CategoryFilter category={category} setCategory={setCategory} />
      <CourseList courses={filtered} onView={(c)=>setSelected(c)} />
      <Modal open={!!selected} onClose={() => setSelected(null)} course={selected || {}} />
    </div>
  );
}

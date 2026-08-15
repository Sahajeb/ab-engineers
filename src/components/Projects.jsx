import { useState } from "react";
import data from "../data/projects";
import GalleryModal from "./GalleryModal";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [activeProject, setActiveProject] = useState(null);

  const filtered =
    filter === "All"
      ? data
      : data.filter((p) => p.category === filter);

  return (
    <section id="projects">
      <div className="container">
      <p className="eyebrow">04 — Selected work</p>
      <h2 className="section-title">Our Projects</h2>

      {/* FILTER */}
      <div className="filter-nav">
        {["All", "Residential", "Commercial", "Hospitality", "Retail"].map((cat) => (
          <button
            key={cat}
            className={filter === cat ? "active" : ""}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* GRID */}
      <div className="grid">
        {filtered.map((p, i) => (
          <div
            className="card"
            key={i}
            onClick={() => setActiveProject(p)}
          >
            <img src={p.image} alt={p.title} loading="lazy" />
            <div className="card-body">
              <h3>{p.title}</h3>
              <p>{p.category}</p>
            </div>
          </div>
        ))}
      </div>
      </div>

      {activeProject && (
        <GalleryModal
          images={activeProject.images}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  );
}
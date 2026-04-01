import { useEffect, useState } from "react";

export default function Projects({ onProjectClick }) {
  const [filter, setFilter] = useState("all");
  const [projects, setProjects] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6);

  // 🔥 FETCH DATA JSON
  useEffect(() => {
    fetch("/projects.json")
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.error("Error load JSON:", err));
  }, []);

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter);

  const visibleProjects = filteredProjects.slice(0, visibleCount);

  const handleFilterChange = (f) => {
    setFilter(f);
    setVisibleCount(6);
  };

  const toggleShowMore = () => {
    if (visibleCount >= filteredProjects.length) {
      setVisibleCount(6);
    } else {
      setVisibleCount(prev => prev + 6);
    }
  };

  return (
    <section className="projects" id="projects">

      {/* FILTER */}
      <div className="filter-bar" data-aos="fade-up">
        {["all", "website publish", "none publish"].map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? "active" : ""}`}
            onClick={() => handleFilterChange(f)}
          >
            {f.toUpperCase()}
            <span className="count">
              {f === "all"
                ? projects.length
                : projects.filter((p) => p.category === f).length}
            </span>
          </button>
        ))}
      </div>

      {/* GRID */}
      <div className="project-grid">
        {filteredProjects.length === 0 ? (
          <div className="empty-state show">
            <span>EMPTY</span>
            <p>No projects found in this category.</p>
          </div>
        ) : (
          visibleProjects.map((p, i) => (
            <div
              key={p.id}
              className="project-card"
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <div className="card-img">
                {p.image ? (
                  <img 
                    src={p.image} 
                    alt={p.title} 
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", borderRadius: "var(--radius-lg)" }} 
                  />
                ) : (
                  <div className="img-placeholder">
                    <span>Project Image</span>
                  </div>
                )}

                <span className={`card-cat ${p.category}`}>
                  {p.category}
                </span>

                <div className="card-overlay">
                  <a href="#" className="overlay-btn" onClick={(e) => { e.preventDefault(); onProjectClick?.(p); }}>
                    View Project
                  </a>
                </div>
              </div>

              <div className="card-body">
                <div className="card-number">
                  {String(p.id).padStart(2, "0")}
                </div>

                <h3 className="card-title">{p.title}</h3>

                <p className="card-desc">{p.desc}</p>

                <div className="card-tools">
                  {p.tools.map((tool, idx) => (
                    <span key={idx} className="tool-tag">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="card-footer">
                <span className="card-year">{p.year}</span>
                <a href="#" className="card-link" onClick={(e) => { e.preventDefault(); onProjectClick?.(p); }}>↗</a>
              </div>
            </div>
          ))
        )}
      </div>

      {filteredProjects.length > 6 && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '3rem' }}>
          <button 
            className="cert-btn" 
            onClick={toggleShowMore}
            data-aos="fade-up"
          >
            {visibleCount >= filteredProjects.length ? "Lebih Sedikit" : "Lebih Banyak"}
          </button>
        </div>
      )}
    </section>
  );
}
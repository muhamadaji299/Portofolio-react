import { useEffect } from "react";
import "./ProjectDetail.css";

export default function ProjectDetail({ project, onClose }) {
  // Prevent body scroll when the detail page is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  if (!project) return null;

  return (
    <div className="project-detail-overlay">
      <div 
        className="project-detail-container" 
        data-aos="zoom-in-up" 
        data-aos-duration="600"
      >
        <button className="project-detail-close" onClick={onClose}>
          <i className="fa-solid fa-xmark"></i> Close
        </button>

        <div className="project-detail-content">
          <div className="project-detail-image-wrapper">
            {project.image ? (
              <img src={project.image} alt={project.title} className="project-detail-image" />
            ) : (
              <div className="img-placeholder">Project Image</div>
            )}
          </div>

          <div className="project-detail-info">
            <span className={`card-cat ${project.category}`}>
              {project.category.toUpperCase()}
            </span>
            <h1 className="project-detail-title">{project.title}</h1>
            <p className="project-detail-desc">{project.desc}</p>
            
            <div className="project-detail-meta">
              <div className="meta-item">
                <span className="meta-label">YEAR</span>
                <span className="meta-value">{project.year}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">TOOLS</span>
                <div className="card-tools" style={{marginTop: '8px', flexWrap: 'wrap'}}>
                  {project.tools?.map((tool, idx) => (
                    <span key={idx} className="tool-tag">{tool}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="project-detail-actions">
              {project.category !== "none publish" && (
                <a href="#" className="detail-btn primary">
                  Live Preview <i className="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
              )}
              <a href="#" className="detail-btn secondary">
                Source Code <i className="fa-brands fa-github"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

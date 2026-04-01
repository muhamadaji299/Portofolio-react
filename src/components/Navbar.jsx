import { useState, useEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // disable scroll saat menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const scrollToSection = (e, item) => {
    e.preventDefault();
    setOpen(false);

    let targetId = item.toLowerCase();
    if (targetId === "project") targetId = "projects";
    if (targetId === "skill") targetId = "skills";

    const target = document.getElementById(targetId);
    if (target) {
      const targetPosition = target.getBoundingClientRect().top + window.scrollY;
      const startPosition = window.scrollY;
      const distance = targetPosition - startPosition;
      const duration = 1200; // Slow, deliberate animation duration in ms
      let start = null;

      // Easing function (easeInOutCubic for very smooth start/end)
      const easeInOutCubic = (t, b, c, d) => {
        t /= d / 2;
        if (t < 1) return (c / 2) * t * t * t + b;
        t -= 2;
        return (c / 2) * (t * t * t + 2) + b;
      };

      const animation = (currentTime) => {
        if (start === null) start = currentTime;
        const timeElapsed = currentTime - start;
        const run = easeInOutCubic(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) {
          requestAnimationFrame(animation);
        }
      };

      requestAnimationFrame(animation);
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <nav>
        <a href="#" className="nav-logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
          AZI<span>.</span>
        </a>

        <button
          className={`hamburger ${open ? "open" : ""}`}
          onClick={() => setOpen(!open)}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </nav>

      {/* OVERLAY */}
      <div className={`nav-overlay ${open ? "open" : ""}`}>

        {/* CLOSE BUTTON */}
        <button className="nav-close" onClick={() => setOpen(false)}>
          ✕
        </button>

        <nav className="nav-menu">
          {["About", "Skill", "Project", "Experience", "Songs", "Contact"].map((item, i) => (
            <a
              key={i}
              href={`#${item.toLowerCase() === 'project' ? 'projects' : item.toLowerCase() === 'skill' ? 'skills' : item.toLowerCase()}`}
              className="nav-menu-link"
              onClick={(e) => scrollToSection(e, item)}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="nav-bottom">
          <span className="nav-bottom-label">azi — portfolio 2025</span>
          <div className="nav-bottom-social">
            <a href="#">Email</a>
            <a href="#">LinkedIn</a>
            <a href="#">Twitter</a>
          </div>
        </div>
      </div>
    </>
  );
}
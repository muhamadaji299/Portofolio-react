import { useState } from "react";
import "./Experience.css";

export default function Experience() {
  const [open, setOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);

  const experiences = [
    {
      period: "5 Month",
      role: "Team Support",
      company: "PT.WAN Teknologi internasional",
      desc: "Membangun UI menggunakan React & Tailwind.",
      tags: ["React", "Tailwind", "Figma", "Git"],
    },
    {
      period: "2022 — 2024",
      role: "Web Developer",
      company: "CV. Digital Kreasi",
      desc: "Fullstack Laravel + Vue + REST API.",
      tags: ["Laravel", "Vue", "MySQL", "API"],
    },
    {
      period: "2021 — 2022",
      role: "Freelance",
      company: "Self-employed",
      desc: "Handle banyak client & project.",
      tags: ["HTML", "JS", "WordPress"],
    },
  ];

  const certifications = [
    { name: "Introduction to Information Security Course", issuer: "Cyber Academy", year: "2025", image: "/public/images/certificate/introduction.png" },
    { name: "Belajar Dasar Pemrograman", issuer: "Dicoding", year: "2026", image: "/public/images/certificate/dasarpemrograman.png" },
  ];

  return (
    <>
      {/* EXPERIENCE */}
      <section className="experience" id="experience">
        <div className="exp-inner">

          {/* LEFT */}
          <div className="exp-left" data-aos="fade-right">
            <div className="section-tag">EXPERIENCE</div>
            <p className="exp-subtitle">
              Perjalanan karir saya dalam membangun produk digital.
            </p>

            <button className="cert-btn" onClick={() => setOpen(true)}>
              Lihat Sertifikasi
            </button>
          </div>

          {/* TIMELINE */}
          <div className="timeline">
            {experiences.map((exp, i) => (
              <div
                key={i}
                className="tl-item"
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <div className="tl-dot">
                  <div className="dot-inner"></div>
                </div>

                <div className="tl-body">
                  <div className="tl-period">{exp.period}</div>
                  <div className="tl-role">{exp.role}</div>
                  <div className="tl-company">{exp.company}</div>
                  <p className="tl-desc">{exp.desc}</p>

                  <div className="tl-tags">
                    {exp.tags.map((tag, idx) => (
                      <span key={idx} className="tl-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL */}
      <div
        className={`modal-backdrop ${open ? "open" : ""}`}
        onClick={(e) => {
          if (e.target.classList.contains("modal-backdrop")) setOpen(false);
        }}
      >
        <div className="modal">
          <div className="modal-header">
            <div className="modal-title">
              SERTIFI<span>KASI</span>
            </div>
            <button className="modal-close" onClick={() => setOpen(false)}>
              ✕
            </button>
          </div>

          <div className="modal-body">
            <div className="cert-grid">
              {certifications.map((c, i) => (
                <div
                  key={i}
                  className="cert-card"
                  onClick={() => setSelectedCert(c)}
                  style={{ cursor: "pointer" }}
                >
                  <div className="cert-issuer">{c.issuer}</div>
                  <div className="cert-name">{c.name}</div>
                  <div className="cert-year">{c.year}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CERTIFICATE LIGHTBOX (GAMBAR) */}
      {selectedCert && (
        <div
          className="cert-lightbox"
          onClick={() => setSelectedCert(null)}
        >
          <div className="cert-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="cert-lightbox-close" onClick={() => setSelectedCert(null)}>
              ✕
            </button>
            <img src={selectedCert.image} alt={selectedCert.name} className="cert-lightbox-img" />

          </div>
        </div>
      )}
    </>
  );
}
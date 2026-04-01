import { useEffect, useRef } from "react";


const categories = [
  {
    id: "frontend",
    name: "Frontend",
    icon: "fa-solid fa-code",
    reverse: false,
    skills: [
      { name: "TypeScript", icon: "fa-brands fa-js" },
      { name: "Tailwind CSS", icon: "fa-brands fa-css3-alt" },
      { name: "Bootstrap", icon: "fa-brands fa-bootstrap" },
      { name: "JavaScript", icon: "fa-brands fa-square-js" },
      { name: "React", icon: "fa-brands fa-react" },
      { name: "HTML5", icon: "fa-brands fa-html5" },
      { name: "CSS3", icon: "fa-brands fa-css3" },
      { name: "Next.js", icon: "fa-solid fa-n" },
    ],
  },
  {
    id: "backend",
    name: "Backend",
    icon: "fa-solid fa-server",
    reverse: true,
    skills: [
      { name: "Node.js", icon: "fa-brands fa-node-js" },
      { name: "PHP", icon: "fa-brands fa-php" },
      { name: "Laravel", icon: "fa-brands fa-laravel" },
      { name: "Express", icon: "fa-brands fa-node" },
      { name: "Nest.js", icon: "fa-solid fa-n" },
      { name: "MySQL", icon: "fa-solid fa-database" },
      { name: "REST API", icon: "fa-solid fa-plug" },
    ],
  },
  {
    id: "tools",
    name: "Tools",
    icon: "fa-solid fa-screwdriver-wrench",
    reverse: false,
    skills: [
      { name: "GitHub", icon: "fa-brands fa-github" },
      { name: "Git", icon: "fa-brands fa-git-alt" },
      { name: "Linux", icon: "fa-brands fa-linux" },
      { name: "Docker", icon: "fa-brands fa-docker" },
      { name: "Postman", icon: "fa-solid fa-paper-plane" },
      { name: "Figma", icon: "fa-brands fa-figma" },
      { name: "VS Code", icon: "fa-solid fa-code" },
      { name: "Vercel", icon: "fa-solid fa-v" },
      { name: "npm", icon: "fa-brands fa-npm" },
    ],
  },
];

/* duplicate array so marquee loops seamlessly */
function doubled(arr) { return [...arr, ...arr]; }

export default function Skills() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
      />

      <section className="skill-page" id="skills">
        <div className="skill-container">
          {/* ── CATEGORIES ── */}
          {categories.map((cat) => (
            <div key={cat.id} className="skill-category">

              {/* heading */}
              <div className="skill-category-head">
                <div className="skill-category-icon">
                  <i className={cat.icon} />
                </div>
                <span className="skill-category-name">{cat.name}</span>
              </div>

              {/* marquee */}
              <div className="skill-marquee-outer">
                <div className={`skill-marquee-track${cat.reverse ? " skill-marquee-track--reverse" : ""}`}>
                  {doubled(cat.skills).map((skill, idx) => (
                    <div key={idx} className="skill-pill">
                      <i className={`${skill.icon} skill-pill-icon`} />
                      <span className="skill-pill-name">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>
    </>
  );
}

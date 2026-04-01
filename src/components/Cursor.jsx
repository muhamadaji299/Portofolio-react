import { useEffect, useState } from "react";

export default function Cursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const move = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const addHover = () => setHover(true);
    const removeHover = () => setHover(false);

    document.addEventListener("mousemove", move);

    const targets = document.querySelectorAll("a, button, .project-card, .skill-card");

    targets.forEach((el) => {
      el.addEventListener("mouseenter", addHover);
      el.addEventListener("mouseleave", removeHover);
    });

    return () => {
      document.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <>
      {/* inner */}
      <div
        className="cursor-dot"
        style={{
          left: position.x,
          top: position.y,
        }}
      />

      {/* outer */}
      <div
        className={`cursor-ring ${hover ? "hover" : ""}`}
        style={{
          left: position.x,
          top: position.y,
        }}
      />
    </>
  );
}
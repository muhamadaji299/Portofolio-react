import { useEffect, useRef } from "react";

export default function Hero() {
  const heroRef = useRef(null);
  const glowRef = useRef(null);

  // Parallax Scroll Animation
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!heroRef.current) return;
          const scrollY = window.scrollY;
          
          const content = heroRef.current.querySelector('.hero-content');
          const shapes = heroRef.current.querySelectorAll('.shape');
          
          if (content) {
            content.style.transform = `translateY(${scrollY * 0.45}px)`;
            content.style.opacity = Math.max(0, 1 - scrollY / 500);
          }
          
          shapes.forEach((shape, index) => {
            const speed = 0.2 + (index * 0.15);
            shape.style.transform = `translateY(${scrollY * speed}px)`;
          });
          
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Interactive Background Glow
  useEffect(() => {
    const hero = heroRef.current;
    const glow = glowRef.current;
    if (!hero || !glow) return;

    // Start coordinates roughly at center
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let animationFrameId;

    const handleMouseMove = (e) => {
      const rect = hero.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
    };

    const loop = () => {
      // Lerp for smooth trailing effect
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      glow.style.transform = `translate(${currentX}px, ${currentY}px)`;
      animationFrameId = requestAnimationFrame(loop);
    };

    hero.addEventListener("mousemove", handleMouseMove);
    loop();

    return () => {
      hero.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      {/* Interactive Glow Background */}
      <div className="hero-glow-container">
        <div className="hero-glow" ref={glowRef}></div>
      </div>

      <div className="shape shape-1"></div>
      <div className="shape shape-2"></div>
      <div className="shape shape-3"></div>
      <div className="shape shape-4"></div>

      <div className="hero-content">
        <div className="badge-hero">Hello !</div>
        <div className="headline-sub">I'M AZI</div>
        <div className="headline-main">WEB DEVELOPER</div>
      </div>  
    </section>
  );
}
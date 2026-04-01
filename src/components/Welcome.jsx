import "./Welcome.css";
import { useEffect, useRef } from "react";

export default function Welcome({ onEnter }) {
  const cursorRef = useRef();
  const greetRef = useRef();
  const subRef = useRef();
  const progressRef = useRef();

  useEffect(() => {
    const cur = cursorRef.current;

    // cursor
    document.addEventListener("mousemove", (e) => {
      cur.style.left = e.clientX + "px";
      cur.style.top = e.clientY + "px";
    });

    const greetings = [
      { text: "HAI,", sub: "Selamat Datang" },
      { text: "HELLO,", sub: "Welcome" },
      { text: "こんにちは、", sub: "ようこそ" },
    ];

    let index = 0;

    function showGreeting() {
      const item = greetings[index];

      greetRef.current.innerHTML = item.text;
      subRef.current.textContent = item.sub;

      greetRef.current.classList.add("enter");
      subRef.current.classList.add("enter");

      setTimeout(() => {
        greetRef.current.classList.remove("enter");
        subRef.current.classList.remove("enter");

        index++;

        if (index < greetings.length) {
          setTimeout(showGreeting, 300);
        } else {
          progressRef.current.style.width = "100%";

          // AUTO MASUK
          setTimeout(() => {
            onEnter();
          }, 800);
        }
      }, 1500);
    }

    setTimeout(showGreeting, 600);
  }, []);

  return (
    <div className="welcome-page">
      <div className="cursor" ref={cursorRef}></div>

      <div className="stage">
        <div className="greeting" ref={greetRef}></div>
        <div className="sub-text" ref={subRef}></div>
      </div>

      <div className="progress-wrap">
        <div className="progress-bar" ref={progressRef}></div>
      </div>
    </div>
  );
}
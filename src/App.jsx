import { useState, useEffect } from "react";
import Welcome from "./components/Welcome";
import Portfolio from "./components/Portfolio";
import Cursor from  "./components/Cursor";
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function App() {
  const [enter, setEnter] = useState(false);

  useEffect(() => {
    AOS.init({
      mirror: true,
      once: false,
      duration: 800,
      offset: 80,
    });
  }, []);

  return (
    <>
    <Cursor/>
      {enter ? <Portfolio /> : <Welcome onEnter={() => setEnter(true)} />}
    </>
  );
}
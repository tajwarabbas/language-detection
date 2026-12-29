import { useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import Results from "./components/Results.jsx";
import Footer from "./components/Footer.jsx";
import useDetection from "./hooks/useDetection.js";

export default function App() {
  const [text, setText] = useState("");
  const detection = useDetection(text);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero text={text} setText={setText} {...detection} />
        <HowItWorks text={text} result={detection.result} />
        <Results />
      </main>
      <Footer />
    </MotionConfig>
  );
}

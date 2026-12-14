import { BrowserRouter } from "react-router-dom";

import {
  About,
  Achievements,
  Contact,
  Experience,
  Hero,
  Navbar,
  Tech,
  Works,
  StarsCanvas,
} from "./components";
import { useEffect } from "react";
import { config } from "./constants/config";
import { InView } from "./components/atoms/InView";

const App = () => {
  useEffect(() => {
    if (document.title !== config.html.title) {
      document.title = config.html.title;
    }
  }, []);

  return (
    <BrowserRouter>
      <div className="bg-primary relative z-0">
        <Navbar />
        <div className="hero-bg">
          <Hero />
        </div>
        <About />
        <div className="relative z-0">
          <Contact />
          <InView className="absolute inset-0 z-[-1]">
            <StarsCanvas />
          </InView>
        </div>
        <Experience />
        <Tech />
        <Works />
        <Achievements />
      </div>
    </BrowserRouter>
  );
};

export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Hero from "./sections/Hero";
import Projects from "./sections/Projects";

import About from "./pages/About";
import Resume from "./pages/Resume";
import BookLog from "./pages/BookLog";
import PlantApp from "./pages/PlantApp";
import MusicPlayer from "./pages/MusicPlayer";

function Home() {
  return (
    <>
      <Hero />
      <Projects />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />
        <Route path="/resume" element={<Resume />} />

        <Route path="/projects/book-log" element={<BookLog />} />
        <Route path="/projects/plant-app" element={<PlantApp />} />
        <Route
          path="/projects/music-player"
          element={<MusicPlayer />}
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
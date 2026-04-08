import { useEffect } from 'react';
import Lenis from 'lenis';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Cursor } from './components/Cursor';
import { BackgroundMesh } from './components/BackgroundMesh';
import { NavBar } from './components/NavBar';
import { Home } from './pages/Home';
import { Design } from './pages/Design';
import { Build } from './pages/Build';
import { Maintain } from './pages/Maintain';
import { ProjectDetails } from './pages/ProjectDetails';
import { Collection } from './pages/Collection';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="relative min-h-screen selection:bg-[#a3cc39]/30 selection:text-[#10291a] font-light bg-transparent">
        <BackgroundMesh />
        <Cursor />
        <NavBar />
        <main className="relative z-10 text-[#10291a] bg-transparent">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services/design" element={<Design />} />
            <Route path="/services/build" element={<Build />} />
            <Route path="/services/maintain" element={<Maintain />} />
            <Route path="/portfolio/:id" element={<ProjectDetails />} />
            <Route path="/collection" element={<Collection />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ReactLenis } from '@studio-freight/react-lenis';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Clientele from './pages/Clientele';
import Contact from './pages/Contact';

export default function App() {
  return (
    <ReactLenis root options={{ lerp: 0.05, smoothWheel: true }}>
      <Router>
        <div className="bg-[#050505] min-h-screen text-white font-sans selection:bg-[#ccff00] selection:text-black flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/clientele" element={<Clientele />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
        </div>
      </Router>
    </ReactLenis>
  );
}
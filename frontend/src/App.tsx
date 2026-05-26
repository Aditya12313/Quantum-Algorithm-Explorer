import { Navigate, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { HomePage } from './pages/HomePage';
import { GroverPage } from './pages/algorithms/GroverPage';
import { DeutschJozsaPage } from './pages/algorithms/DeutschJozsaPage';
import { TeleportationPage } from './pages/algorithms/TeleportationPage';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-ink-950 text-white">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-hero-radial opacity-90" />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-quantum-grid bg-[size:28px_28px] opacity-25" />
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/algorithms/grover" element={<GroverPage />} />
        <Route path="/algorithms/deutsch-jozsa" element={<DeutschJozsaPage />} />
        <Route path="/algorithms/teleportation" element={<TeleportationPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

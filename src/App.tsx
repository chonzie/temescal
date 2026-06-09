import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { HomePage } from "./pages/HomePage";
import { SchedulePage } from "./pages/SchedulePage";
import { BookmarksPage } from "./pages/BookmarksPage";
import { MapPage } from "./pages/MapPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/schedule" element={<SchedulePage />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/bookmarks" element={<BookmarksPage />} />
          </Routes>
        </main>

        <footer className="border-t border-temescal-border py-5 px-4 text-center font-mono text-xs text-temescal-muted">
          🍴 Taste of Temescal — Temescal District, Oakland 🍴
        </footer>
      </div>
    </BrowserRouter>
  );
}

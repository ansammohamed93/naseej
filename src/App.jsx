import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import Piece from "./pages/Piece.jsx";
import Lookbook from "./pages/Lookbook.jsx";
import Atelier from "./pages/Atelier.jsx";
import Visit from "./pages/Visit.jsx";
import Sizes from "./pages/Sizes.jsx";

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="app">
      <ScrollTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:id" element={<Piece />} />
          <Route path="/lookbook" element={<Lookbook />} />
          <Route path="/atelier" element={<Atelier />} />
          <Route path="/visit" element={<Visit />} />
          <Route path="/sizes" element={<Sizes />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

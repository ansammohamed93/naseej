import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppFloat from "./components/WhatsAppFloat.jsx";
import BagDrawer from "./components/BagDrawer.jsx";
import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import Product from "./pages/Product.jsx";
import Look from "./pages/Look.jsx";
import Lookbook from "./pages/Lookbook.jsx";
import Story from "./pages/Story.jsx";
import Visit from "./pages/Visit.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:id" element={<Product />} />
          <Route path="/look" element={<Look />} />
          <Route path="/lookbook" element={<Lookbook />} />
          <Route path="/story" element={<Story />} />
          <Route path="/visit" element={<Visit />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <BagDrawer />
      <WhatsAppFloat />
    </>
  );
}

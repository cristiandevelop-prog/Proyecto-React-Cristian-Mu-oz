import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Inicio from "./pages/Inicio.jsx";
import Nosotros from "./pages/Nosotros.jsx";
import Programas from "./pages/Programas.jsx";
import Admisiones from "./pages/Admisiones.jsx";
import Contacto from "./pages/Contacto.jsx";
import "./App.css";

const App = () => {
  return (
    <div className="app">
      {/* Componentes fijos: se escriben una sola vez y no cambian al navegar */}
      <Header />
      <Navbar />

      {/* Solo esta parte cambia según la ruta */}
      <div className="app_contenido">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/programas" element={<Programas />} />
          <Route path="/admisiones" element={<Admisiones />} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
};

export default App;

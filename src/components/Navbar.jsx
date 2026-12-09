import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar" aria-label="Menú principal">
      <ul className="navbar_lista">
        <li>
          <Link to="/" className="navbar_enlace">Inicio</Link>
        </li>
        <li>
          <Link to="/nosotros" className="navbar_enlace">Nosotros</Link>
        </li>
        <li>
          <Link to="/programas" className="navbar_enlace">Programas</Link>
        </li>
        <li>
          <Link to="/admisiones" className="navbar_enlace">Admisiones</Link>
        </li>
        <li>
          <Link to="/contacto" className="navbar_enlace">Contacto</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;

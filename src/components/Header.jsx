import { Link } from "react-router-dom";
import logo from "../assets/img/logo.jpg";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="header_contenido">
        <Link to="/" className="header_marca">
          <img
            src={logo}
            alt="Logo del colegio: sol amarillo con dos aves blancas volando"
            className="header_logo"
          />
          <div>
            <h1 className="header_titulo">Colegio Horizonte</h1>
            <p className="header_lema">Educamos para transformar el futuro</p>
          </div>
        </Link>
      </div>
    </header>
  );
};

export default Header;

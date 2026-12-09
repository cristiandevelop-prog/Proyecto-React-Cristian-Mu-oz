import { Link } from "react-router-dom";
import banner from "../assets/img/banner-inicio.jpg";
import "./Inicio.css";

const razones = [
  {
    titulo: "Docentes calificados",
    texto: "Profesores con formación de posgrado y actualización constante.",
  },
  {
    titulo: "Laboratorios modernos",
    texto: "Salas de sistemas, robótica y ciencias naturales.",
  },
  {
    titulo: "Formación integral",
    texto: "Arte, deporte y convivencia como parte del día a día.",
  },
];

const Inicio = () => {
  return (
    <main className="main">
      <section className="banner">
        <img
          src={banner}
          alt="Foto grupal de estudiantes con uniforme frente a las banderas del colegio"
          className="banner_imagen"
        />
        <div className="banner_texto">
          <h2>Bienvenidos al Colegio Horizonte</h2>
          <p>Más de 25 años formando niños y jóvenes con valores, ciencia y tecnología.</p>
          <Link to="/admisiones" className="boton">
            Inscríbete ahora
          </Link>
        </div>
      </section>

      <section className="razones">
        <h2 className="razones_titulo">¿Por qué elegirnos?</h2>
        <div className="razones_grid">
          {razones.map((razon) => (
            <article key={razon.titulo} className="razones_tarjeta">
              <h3>{razon.titulo}</h3>
              <p>{razon.texto}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Inicio;

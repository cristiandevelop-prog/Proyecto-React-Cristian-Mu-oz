import primaria from "../assets/img/primaria.jpg";
import secundaria from "../assets/img/secundaria.jpg";
import mediaTecnica from "../assets/img/media-tecnica.jpg";
import "./Programas.css";

const programas = [
  {
    nombre: "Primaria",
    imagen: primaria,
    alt: "Estudiantes de primaria con uniforme en el patio del colegio",
    descripcion: "Grados 1.° a 5.°. Lectura, matemáticas y exploración del entorno.",
  },
  {
    nombre: "Secundaria",
    imagen: secundaria,
    alt: "Foto grupal de estudiantes de secundaria en el patio cubierto del colegio",
    descripcion: "Grados 6.° a 9.°. Ciencias, inglés y pensamiento computacional.",
  },
  {
    nombre: "Media técnica",
    imagen: mediaTecnica,
    alt: "Estudiantes de media técnica programando en computadores portátiles",
    descripcion:
      "Grados 10.° y 11.° con énfasis en desarrollo de software, en articulación con el SENA.",
  },
];

const Programas = () => {
  return (
    <main className="main">
      <h2 className="programas_titulo">Nuestros programas</h2>
      <section className="programas">
        {programas.map((programa) => (
          <article key={programa.nombre} className="programa">
            <img src={programa.imagen} alt={programa.alt} className="programa_imagen" />
            <div className="programa_cuerpo">
              <h3>{programa.nombre}</h3>
              <p>{programa.descripcion}</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
};

export default Programas;

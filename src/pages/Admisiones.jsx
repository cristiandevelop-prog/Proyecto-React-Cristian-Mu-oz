import admisiones from "../assets/img/admisiones.webp";
import "./Admisiones.css";

const pasos = [
  "Diligencia el formulario de preinscripción.",
  "Entrega los documentos en secretaría.",
  "Asiste a la entrevista con el estudiante y el acudiente.",
  "Recibe la respuesta y formaliza la matrícula.",
];

const documentos = [
  { documento: "Registro civil o tarjeta de identidad", observacion: "Copia legible" },
  { documento: "Certificado de notas", observacion: "Último año cursado" },
  { documento: "Paz y salvo", observacion: "Del colegio anterior" },
  { documento: "Fotos 3x4", observacion: "Fondo blanco, 2 unidades" },
];

const Admisiones = () => {
  return (
    <main className="main">
      <section className="proceso">
        <img
          src={admisiones}
          alt="Imagen con el texto Proceso de admisión y un ícono de documento"
          className="proceso_imagen"
        />
        <div>
          <h2>Proceso de admisión 2027</h2>
          <ol className="proceso_pasos">
            {pasos.map((paso) => (
              <li key={paso}>{paso}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="documentos">
        <h2>Documentos requeridos</h2>
        <table className="documentos_tabla">
          <thead>
            <tr>
              <th>Documento</th>
              <th>Observación</th>
            </tr>
          </thead>
          <tbody>
            {documentos.map((fila) => (
              <tr key={fila.documento}>
                <td>{fila.documento}</td>
                <td>{fila.observacion}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
};

export default Admisiones;

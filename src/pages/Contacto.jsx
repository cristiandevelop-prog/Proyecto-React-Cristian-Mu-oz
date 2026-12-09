import contacto from "../assets/img/contacto.png";
import "./Contacto.css";

const Contacto = () => {
  const enviarFormulario = (evento) => {
    evento.preventDefault();
    alert("¡Gracias! Hemos recibido tu mensaje y te responderemos pronto.");
    evento.target.reset();
  };

  return (
    <main className="main">
      <section className="contacto">
        <div className="contacto_info">
          <img
            src={contacto}
            alt="Imagen con el texto Contáctenos e íconos de celular, correo y teléfono"
            className="contacto_imagen"
          />
          <h2>Información de contacto</h2>
          <ul className="contacto_datos">
            <li>
              <strong>Dirección:</strong> Calle 5 # 10-20, Popayán, Cauca
            </li>
            <li>
              <strong>Teléfono:</strong> (602) 820 0000
            </li>
            <li>
              <strong>Correo:</strong> info@colegiohorizonte.edu.co
            </li>
            <li>
              <strong>Horario:</strong> Lunes a viernes, 7:00 a.m. a 4:00 p.m.
            </li>
          </ul>
        </div>

        <form className="formulario" onSubmit={enviarFormulario}>
          <h2>Escríbenos</h2>

          <label htmlFor="nombre">Nombre completo</label>
          <input id="nombre" name="nombre" type="text" required />

          <label htmlFor="correo">Correo electrónico</label>
          <input id="correo" name="correo" type="email" required />

          <label htmlFor="asunto">Asunto</label>
          <select id="asunto" name="asunto">
            <option>Información general</option>
            <option>Admisiones</option>
            <option>Programas</option>
          </select>

          <label htmlFor="mensaje">Mensaje</label>
          <textarea id="mensaje" name="mensaje" rows="5" required />

          <button type="submit" className="boton">
            Enviar mensaje
          </button>
        </form>
      </section>
    </main>
  );
};

export default Contacto;

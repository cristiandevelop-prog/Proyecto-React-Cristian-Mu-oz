import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer_contenido">
        <div>
          <h3 className="footer_titulo">Colegio Horizonte</h3>
          <p>Calle 5 # 10-20, Popayán, Cauca</p>
        </div>
        <div>
          <h3 className="footer_titulo">Contacto</h3>
          <p>Tel: (602) 820 0000</p>
          <p>info@colegiohorizonte.edu.co</p>
        </div>
        <div>
          <h3 className="footer_titulo">Horario</h3>
          <p>Lunes a viernes, 7:00 a.m. a 4:00 p.m.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

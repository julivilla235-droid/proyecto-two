
const Encabezado = () => {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            MiSitio
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#menu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="menu">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link active" href="#">Inicio</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Servicios</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Contacto</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero morado */}
      <header
        className="text-white text-center py-5"
        style={{
          background: 'linear-gradient(135deg, #6f42c1, #a855f7)',
        }}
      >
        <div className="container">
          <h1 className="display-4 fw-bold mb-3">
            Mi sitio con React y Vite
          </h1>

          <p className="lead mb-4">
            Aplicación moderna, rápida y responsiva usando Bootstrap.
          </p>

          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <button className="btn btn-light fw-semibold px-4">
              Empezar
            </button>
            <button className="btn btn-outline-light fw-semibold px-4">
              Saber más
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

export default Encabezado;
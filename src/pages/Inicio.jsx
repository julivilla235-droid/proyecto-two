import { Link } from 'react-router-dom';

const Inicio = () => {
  return (
    <div className="container mt-5 mb-5">
      <div className="row">
        <div className="col-md-12">
          <h1 className="text-center mb-4" style={{ color: '#7b2cbf', fontSize: '3rem', fontWeight: 'bold' }}>Bienvenido a Nuestra Página</h1>
          <div className="alert alert-light border-3 p-4" style={{ borderColor: '#7b2cbf' }}>
            <h3 style={{ color: '#7b2cbf' }}>¿Qué es Vite?</h3>
            <p className="lead">
              Vite es una herramienta moderna de construcción que proporciona una experiencia de desarrollo más rápida y ágil para proyectos web. 
              Combina características de compiladores como esbuild con un servidor de desarrollo nativo en ES modules.
            </p>
          </div>
          
          <div className="row mt-5">
            <div className="col-md-6 mb-3">
              <div className="card h-100" style={{ borderColor: '#7b2cbf', borderWidth: '2px' }}>
                <div className="card-body text-center">
                  <h5 className="card-title" style={{ color: '#7b2cbf' }}>⚡ Velocidad Extrema</h5>
                  <p className="card-text">Disfruta de tiempos de compilación instantáneos y Hot Module Replacement para una experiencia de desarrollo fluida.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 mb-3">
              <div className="card h-100" style={{ borderColor: '#7b2cbf', borderWidth: '2px' }}>
                <div className="card-body text-center">
                  <h5 className="card-title" style={{ color: '#7b2cbf' }}>📦 Optimización</h5>
                  <p className="card-text">Crea bundles optimizados listos para producción con soporte para code-splitting automático.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="row mt-4">
            <div className="col-md-6 mb-3">
              <div className="card h-100" style={{ borderColor: '#7b2cbf', borderWidth: '2px' }}>
                <div className="card-body text-center">
                  <h5 className="card-title" style={{ color: '#7b2cbf' }}>🎯 Frameworks Modernos</h5>
                  <p className="card-text">Compatible con React, Vue, Svelte y otros frameworks más populares del ecosistema web.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 mb-3">
              <div className="card h-100" style={{ borderColor: '#7b2cbf', borderWidth: '2px' }}>
                <div className="card-body text-center">
                  <h5 className="card-title" style={{ color: '#7b2cbf' }}>🚀 Renderizado en Servidor</h5>
                  <p className="card-text">Soporte integrado para SSR para crear aplicaciones web isomórficas escalables.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="row mt-5">
            <div className="col-md-6 text-center">
              <Link to="/caracteristicas" className="btn btn-lg" style={{ backgroundColor: '#7b2cbf', color: 'white' }}>
                Ver Características
              </Link>
            </div>
            <div className="col-md-6 text-center">
              <Link to="/historia" className="btn btn-lg" style={{ borderColor: '#7b2cbf', color: '#7b2cbf', border: '2px solid' }}>
                Conocer Historia
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Inicio
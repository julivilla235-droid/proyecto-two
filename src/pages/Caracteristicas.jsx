import { Link } from 'react-router-dom';

const Caracteristicas = () => {
  const features = [
    {
      title: 'Desarrollo Rápido',
      description: 'Vite ofrece Hot Module Replacement (HMR) instantáneo para una experiencia de desarrollo sin fricciones.',
      icon: '⚡'
    },
    {
      title: 'Compilación Optimizada',
      description: 'Utiliza Rollup para compilar aplicaciones de producción altamente optimizadas.',
      icon: '📦'
    },
    {
      title: 'Compatibilidad Moderna',
      description: 'Soporta características modernas de JavaScript y frameworks populares como React, Vue y Svelte.',
      icon: '🎯'
    },
    {
      title: 'Bundling Inteligente',
      description: 'Vite divide automáticamente el código en chunks para optimizar el rendimiento de carga.',
      icon: '🚀'
    },
    {
      title: 'Velocidad de Compilación',
      description: 'Los tiempos de inicio del servidor son significativamente más rápidos que otras herramientas.',
      icon: '💨'
    },
    {
      title: 'Configuración Simple',
      description: 'Funciona con cero configuración para la mayoría de casos, manteniendo la flexibilidad cuando la necesitas.',
      icon: '✨'
    }
  ]

  return (
    <div className="container mt-5 mb-5">
      <h1 className="text-center mb-5" style={{ color: '#7b2cbf', fontSize: '2.5rem', fontWeight: 'bold' }}>Características de Vite</h1>
      <p className="text-center lead mb-5">Descubre por qué Vite es la herramienta preferida para el desarrollo moderno</p>
      <div className="row">
        {features.map((feature, index) => (
          <div key={index} className="col-md-6 mb-4">
            <div className="card border-0 h-100 shadow-sm" style={{ borderColor: '#7b2cbf', borderWidth: '2px' }}>
              <div className="card-body">
                <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{feature.icon}</div>
                <h5 className="card-title" style={{ color: '#7b2cbf', fontWeight: 'bold' }}>{feature.title}</h5>
                <p className="card-text">{feature.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-5">
        <Link to="/" className="btn btn-lg me-3" style={{ backgroundColor: '#7b2cbf', color: 'white' }}>
          Volver al Inicio
        </Link>
        <Link to="/historia" className="btn btn-lg" style={{ borderColor: '#7b2cbf', color: '#7b2cbf', border: '2px solid' }}>
          Ver Historia
        </Link>
      </div>
    </div>
  )
}

export default Caracteristicas
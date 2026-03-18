import { useEffect, useState } from 'react'

const btnStyle = {
  background: 'none',
  border: 'none',
  color: 'white',
  fontWeight: 'bold',
  cursor: 'pointer',
  textTransform: 'uppercase',
  fontSize: '14px'
};

// CATEGORIA
const bannerData = {
  todas: {
    titulo: "Bienvenido a Recipe Hub",
    sub: "Explora todos nuestros departamentos",
    img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80"
  },
  "men's clothing": {
    titulo: "Ropa de Caballero",
    sub: "Estilo y confort para el hombre moderno",
    img: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=1200&q=80"
  },
  "women's clothing": {
    titulo: "Moda Femenina",
    sub: "Tendencias exclusivas para ti",
    img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80"
  },
  electronics: {
    titulo: "Tecnología de Punta",
    sub: "Lo último en gadgets y pantallas",
    img: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1200&q=80"
  },
  jewelery: {
    titulo: "Joyería Fina",
    sub: "Brillo y elegancia en cada pieza",
    img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80"
  }
};

function App() {
  const [productos, setProductos] = useState([])
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('todas')

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProductos(data));
  }, [])

  const productosFiltrados = categoriaSeleccionada === 'todas' 
    ? productos 
    : productos.filter(p => p.category === categoriaSeleccionada)

  return (
    <div style={{ fontFamily: 'Arial', backgroundColor: '#fcfcfc', minHeight: '100vh' }}>
      
      {/* HEADER */}
      <header style={{
        backgroundColor: '#8B4513', 
        padding: '15px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        color: 'white',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        <div>
          <h2 style={{ margin: 0 }}>RECIPE HUB</h2>
          <small>Tienda Multi-Departamento</small>
        </div>
        <nav style={{ display: 'flex', gap: '20px' }}>
          <button onClick={() => setCategoriaSeleccionada('todas')} style={btnStyle}>Inicio</button>
          <button onClick={() => setCategoriaSeleccionada('electronics')} style={btnStyle}>Electrónica</button>
          <button onClick={() => setCategoriaSeleccionada('jewelery')} style={btnStyle}>Joyería</button>
          <button onClick={() => setCategoriaSeleccionada("men's clothing")} style={btnStyle}>Hombre</button>
          <button onClick={() => setCategoriaSeleccionada("women's clothing")} style={btnStyle}>Mujer</button>
        </nav>
      </header>

      {/* BANNER DINÁMICO */}
      <div style={{
        width: '100%',
        height: '450px',
        backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.2)), url(${bannerData[categoriaSeleccionada].img})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        transition: 'background-image 0.5s ease-in-out',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '4rem', margin: 0, textTransform: 'uppercase' }}>
          {bannerData[categoriaSeleccionada].titulo}
        </h1>
        <p style={{ fontSize: '1.5rem' }}>{bannerData[categoriaSeleccionada].sub}</p>
        
        {/* Puntos de navegación del carrusel */}
        <div style={{ display: 'flex', gap: '10px', marginTop: '30px' }}>
          {Object.keys(bannerData).map(cat => (
            <div 
              key={cat}
              onClick={() => setCategoriaSeleccionada(cat)}
              style={{
                width: '12px', height: '12px', borderRadius: '50%',
                backgroundColor: categoriaSeleccionada === cat ? 'white' : 'rgba(255,255,255,0.3)',
                cursor: 'pointer',
                border: '1px solid white'
              }}
            />
          ))}
        </div>
      </div>

      {/* GRILLA DE PRODUCTOS */}
      <div style={{ padding: '40px 5%' }}>
        <h2 style={{ color: '#333', textAlign: 'center', marginBottom: '30px' }}>
          Mostrando: {categoriaSeleccionada === 'todas' ? 'Todo el Inventario' : categoriaSeleccionada}
        </h2>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
          gap: '30px' 
        }}>
          {productosFiltrados.map((producto) => (
            <div key={producto.id} style={{ 
              backgroundColor: 'white', padding: '20px', borderRadius: '8px', 
              textAlign: 'center', boxShadow: '0 2px 15px rgba(0,0,0,0.05)'
            }}>
              <div style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img src={producto.image} alt={producto.title} style={{ maxHeight: '100%', maxWidth: '100%' }} />
              </div>
              <h3 style={{ fontSize: '14px', margin: '15px 0', height: '40px', overflow: 'hidden' }}>{producto.title}</h3>
              <p style={{ color: '#8B4513', fontWeight: 'bold', fontSize: '20px' }}>${producto.price}</p>
              <button style={{
                backgroundColor: '#8B4513', color: 'white', border: 'none',
                padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', width: '100%'
              }}>Añadir al carrito</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
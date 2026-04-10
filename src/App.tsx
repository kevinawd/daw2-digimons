import { useState } from 'react'
import './App.css'
import { Card, Form } from './components'
import useApi from './hooks/useApi'

function App() {
  const { digimons } = useApi()
  const [busqueda, setBusqueda] = useState('')
  const [filtro, setFiltro] = useState('')

  const niveles = [...new Set(digimons.map(d => d.nivel))]
  const filtrados = digimons.filter(d => 
    d.nombre.toLowerCase().includes(busqueda.toLowerCase()) &&
    (filtro === '' || d.nivel === filtro)
  )

  return (
    <>
      <h1 className='text-3xl font-bold text-center my-4 text-white'>Digimons</h1>
      <Form 
        onBusqueda={setBusqueda}
        onFilter={setFiltro}
        nivel={niveles}
      />
      <div className='grid grid-cols-1 max-w-6xl sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10'>
        {filtrados.map((p, index) => (
          <Card 
            key={index} 
            nombre={p.nombre}
            nivel={p.nivel}
            imagen={p.imagen}
            />
        ))}
      </div>
    </>
  )
}

export default App

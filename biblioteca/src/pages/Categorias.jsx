import { useEffect, useState } from 'react'
import { supabase } from '../supabase'

function Categorias() {
  const [categorias, setCategorias] = useState([])
  const [nombre, setNombre] = useState('')

  useEffect(() => {
    obtenerCategorias()
  }, [])

  async function obtenerCategorias() {
    const { data, error } = await supabase
      .from('categorias')
      .select('*')

    if (error) {
      alert(error.message)
      return
    }

    setCategorias(data || [])
  }

  async function agregarCategoria() {
    const { error } = await supabase
      .from('categorias')
      .insert([
        {
          nombre: nombre
        }
      ])

    if (error) {
      alert(error.message)
      return
    }

    setNombre('')
    obtenerCategorias()
  }

  return (
    <div>
      <h2>Categorías</h2>

      <input
        type="text"
        placeholder="Nombre de la categoría"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <button onClick={agregarCategoria}>
        Guardar
      </button>

      <hr />

      {categorias.map((categoria) => (
        <div key={categoria.id_categoria}>
          {categoria.nombre}
        </div>
      ))}
    </div>
  )
}

export default Categorias
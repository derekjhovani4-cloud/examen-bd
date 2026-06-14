import { useEffect, useState } from 'react'
import { supabase } from '../supabase'

function Autores() {
  const [autores, setAutores] = useState([])
  const [nombre, setNombre] = useState('')

  useEffect(() => {
    obtenerAutores()
  }, [])

  async function obtenerAutores() {
    const { data, error } = await supabase
      .from('autores')
      .select('*')

    if (error) {
      alert(error.message)
      return
    }

    setAutores(data || [])
  }

  async function agregarAutor() {
    const { error } = await supabase
      .from('autores')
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
    obtenerAutores()
  }

  return (
    <div>
      <h2>Autores</h2>

      <input
        type="text"
        placeholder="Nombre del autor"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <button onClick={agregarAutor}>
        Guardar
      </button>

      <hr />

      {autores.map((autor) => (
        <div key={autor.id_autor}>
          {autor.nombre}
        </div>
      ))}
    </div>
  )
}

export default Autores
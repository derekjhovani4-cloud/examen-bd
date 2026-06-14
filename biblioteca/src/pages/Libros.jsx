import { useEffect, useState } from 'react'
import { supabase } from '../supabase'

function Libros() {
  const [titulo, setTitulo] = useState('')
  const [stock, setStock] = useState(0)

  const [autor, setAutor] = useState('')
  const [categoria, setCategoria] = useState('')
  const [editorial, setEditorial] = useState('')

  const [autores, setAutores] = useState([])
  const [categorias, setCategorias] = useState([])
  const [editoriales, setEditoriales] = useState([])
  const [libros, setLibros] = useState([])

  useEffect(() => {
    obtenerAutores()
    obtenerCategorias()
    obtenerEditoriales()
    obtenerLibros()
  }, [])

  async function obtenerAutores() {
    const { data } = await supabase
      .from('autores')
      .select('*')

    setAutores(data || [])
  }

  async function obtenerCategorias() {
    const { data } = await supabase
      .from('categorias')
      .select('*')

    setCategorias(data || [])
  }

  async function obtenerEditoriales() {
    const { data } = await supabase
      .from('editoriales')
      .select('*')

    setEditoriales(data || [])
  }

  async function obtenerLibros() {
    const { data } = await supabase
      .from('libros')
      .select('*')

    setLibros(data || [])
  }

  async function agregarLibro() {
    const { error } = await supabase
      .from('libros')
      .insert([
        {
          titulo: titulo,
          stock: stock,
          id_autor: autor,
          id_categoria: categoria,
          id_editorial: editorial
        }
      ])

    if (error) {
      alert(error.message)
      return
    }

    setTitulo('')
    setStock(0)

    obtenerLibros()
  }

  return (
    <div>
      <h2>Libros</h2>

      <input
        type="text"
        placeholder="Título"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Stock"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
      />

      <br /><br />

      <select
        value={autor}
        onChange={(e) => setAutor(e.target.value)}
      >
        <option value="">Seleccione Autor</option>

        {autores.map((a) => (
          <option
            key={a.id_autor}
            value={a.id_autor}
          >
            {a.nombre}
          </option>
        ))}
      </select>

      <br /><br />

      <select
        value={categoria}
        onChange={(e) => setCategoria(e.target.value)}
      >
        <option value="">Seleccione Categoría</option>

        {categorias.map((c) => (
          <option
            key={c.id_categoria}
            value={c.id_categoria}
          >
            {c.nombre}
          </option>
        ))}
      </select>

      <br /><br />

      <select
        value={editorial}
        onChange={(e) => setEditorial(e.target.value)}
      >
        <option value="">Seleccione Editorial</option>

        {editoriales.map((e) => (
          <option
            key={e.id_editorial}
            value={e.id_editorial}
          >
            {e.nombre}
          </option>
        ))}
      </select>

      <br /><br />

      <button onClick={agregarLibro}>
        Guardar
      </button>

      <hr />

      {libros.map((libro) => (
        <div key={libro.id_libro}>
          {libro.titulo}
        </div>
      ))}
    </div>
  )
}

export default Libros
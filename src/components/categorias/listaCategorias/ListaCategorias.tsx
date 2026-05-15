import { useEffect, useState } from 'react'
import type Categoria from '../../../models/Categoria'
import { buscar } from '../../../services/Service'
import CardCategorias from '../cardCategorias/CardCategorias'

function ListaCategorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([])

  async function buscarCategorias() {
    try {
      await buscar('/categorias', setCategorias)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    buscarCategorias()
  }, [])

  return (
    <main className="flex flex-1 justify-center bg-slate-100 px-8 py-16">
      <section className="flex w-full max-w-6xl flex-col gap-8">
        <h2 className="text-center text-4xl font-bold text-cyan-900">
          Categorias
        </h2>

        <div className="grid grid-cols-1 gap-6">
          {categorias.map((categoria) => (
            <CardCategorias key={categoria.id} categoria={categoria} />
          ))}
        </div>
      </section>
    </main>
  )
}

export default ListaCategorias

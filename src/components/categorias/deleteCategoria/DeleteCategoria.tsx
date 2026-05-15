import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import type Categoria from '../../../models/Categoria'
import { buscar, deletar } from '../../../services/Service'

function DeleteCategoria() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()

  const [categoria, setCategoria] = useState<Categoria>({
    id: 0,
    descricao: '',
  })

  async function buscarCategoriaPorId(id: string) {
    try {
      await buscar(`/categorias/${id}`, setCategoria)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarCategoriaPorId(id)
    }
  }, [id])

  async function apagarCategoria() {
    try {
      await deletar(`/categorias/${id}`)
      retornar()
    } catch (error) {
      console.log(error)
    }
  }

  function retornar() {
    navigate('/categorias')
  }

  return (
    <main className="flex flex-1 items-center justify-center bg-slate-100 px-8 py-16">
      <section className="flex w-full max-w-3xl flex-col gap-6 rounded-lg bg-white p-8 text-center shadow">
        <h2 className="text-4xl font-bold text-cyan-900">Deletar Categoria</h2>
        <p className="text-xl text-slate-700">
          Voce tem certeza que deseja apagar a categoria
          <span className="font-bold"> {categoria.descricao}</span>?
        </p>

        <div className="flex justify-center gap-4">
          <button
            className="rounded bg-slate-500 px-6 py-3 font-semibold text-white hover:bg-slate-600"
            onClick={retornar}
          >
            Nao
          </button>
          <button
            className="rounded bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700"
            onClick={apagarCategoria}
          >
            Sim
          </button>
        </div>
      </section>
    </main>
  )
}

export default DeleteCategoria

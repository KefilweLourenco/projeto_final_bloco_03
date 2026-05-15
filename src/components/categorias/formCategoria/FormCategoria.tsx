import { useEffect, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import type Categoria from '../../../models/Categoria'
import { atualizar, buscar, cadastrar } from '../../../services/Service'

function FormCategoria() {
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

  function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
    setCategoria({
      ...categoria,
      [e.target.name]: e.target.value,
    })
  }

  async function gerarNovaCategoria(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    try {
      if (id !== undefined) {
        await atualizar('/categorias', categoria, setCategoria)
      } else {
        await cadastrar('/categorias', categoria, setCategoria)
      }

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
      <section className="flex w-full max-w-3xl flex-col rounded-lg bg-white p-8 shadow">
        <h2 className="text-center text-4xl font-bold text-cyan-900">
          {id === undefined ? 'Cadastrar Categoria' : 'Editar Categoria'}
        </h2>

        <form className="mt-8 flex flex-col gap-4" onSubmit={gerarNovaCategoria}>
          <div className="flex flex-col gap-2">
            <label htmlFor="descricao" className="text-lg font-semibold text-slate-700">
              Descricao da Categoria
            </label>
            <input
              type="text"
              id="descricao"
              name="descricao"
              placeholder="Digite a descricao da categoria"
              className="rounded border border-slate-300 p-3 outline-none"
              value={categoria.descricao}
              onChange={atualizarEstado}
            />
          </div>

          <button
            type="submit"
            className="rounded bg-cyan-700 py-3 font-semibold text-white hover:bg-cyan-800"
          >
            {id === undefined ? 'Cadastrar' : 'Atualizar'}
          </button>
        </form>
      </section>
    </main>
  )
}

export default FormCategoria

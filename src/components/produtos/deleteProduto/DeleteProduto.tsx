import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import type Produto from '../../../models/Produto'
import { buscar, deletar } from '../../../services/Service'

function DeleteProduto() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()

  const [produto, setProduto] = useState<Produto>({
    id: 0,
    nome: '',
    descricao: '',
    preco: 0,
    quantidade: 0,
    dataValidade: '',
    categoria: null,
  })

  async function buscarProdutoPorId(id: string) {
    try {
      await buscar(`/produtos/${id}`, setProduto)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarProdutoPorId(id)
    }
  }, [id])

  async function apagarProduto() {
    try {
      await deletar(`/produtos/${id}`)
      retornar()
    } catch (error) {
      console.log(error)
    }
  }

  function retornar() {
    navigate('/produtos')
  }

  return (
    <main className="flex flex-1 items-center justify-center bg-gradient-to-b from-cyan-50 to-slate-100 px-8 py-16">
      <section className="flex w-full max-w-3xl flex-col gap-6 rounded-2xl bg-white p-8 text-center shadow-sm">
        <h2 className="text-4xl font-bold text-cyan-950">Deletar Produto</h2>
        <p className="text-xl text-slate-700">
          Voce tem certeza que deseja apagar o produto
          <span className="font-bold"> {produto.nome}</span>?
        </p>

        <div className="flex justify-center gap-4">
          <button
            className="rounded-lg bg-slate-500 px-6 py-3 font-semibold text-white hover:bg-slate-600"
            onClick={retornar}
          >
            Nao
          </button>
          <button
            className="rounded-lg bg-rose-600 px-6 py-3 font-semibold text-white hover:bg-rose-700"
            onClick={apagarProduto}
          >
            Sim
          </button>
        </div>
      </section>
    </main>
  )
}

export default DeleteProduto

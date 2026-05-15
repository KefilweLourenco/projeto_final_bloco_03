import { useEffect, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import type Categoria from '../../../models/Categoria'
import type Produto from '../../../models/Produto'
import { atualizar, buscar, cadastrar } from '../../../services/Service'

function FormProduto() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()

  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [categoria, setCategoria] = useState<Categoria>({
    id: 0,
    descricao: '',
  })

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

  async function buscarCategorias() {
    try {
      await buscar('/categorias', setCategorias)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    buscarCategorias()

    if (id !== undefined) {
      buscarProdutoPorId(id)
    }
  }, [id])

  useEffect(() => {
    setProduto({
      ...produto,
      categoria: categoria,
    })
  }, [categoria])

  function atualizarEstado(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setProduto({
      ...produto,
      [e.target.name]:
        e.target.name === 'preco' || e.target.name === 'quantidade'
          ? Number(e.target.value)
          : e.target.value,
    })
  }

  function atualizarCategoria(e: ChangeEvent<HTMLSelectElement>) {
    const categoriaSelecionada = categorias.find(
      (item) => item.id === Number(e.target.value),
    )

    if (categoriaSelecionada) {
      setCategoria(categoriaSelecionada)
    }
  }

  async function gerarNovoProduto(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    try {
      if (id !== undefined) {
        await atualizar('/produtos', produto, setProduto)
      } else {
        await cadastrar('/produtos', produto, setProduto)
      }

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
      <section className="flex w-full max-w-4xl flex-col rounded-2xl bg-white p-8 shadow-sm">
        <h2 className="text-center text-4xl font-bold text-cyan-950">
          {id === undefined ? 'Cadastrar Produto' : 'Editar Produto'}
        </h2>

        <form className="mt-8 flex flex-col gap-4" onSubmit={gerarNovoProduto}>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="nome" className="font-semibold text-slate-700">
                Nome do Produto
              </label>
              <input
                type="text"
                id="nome"
                name="nome"
                className="rounded-lg border border-slate-300 p-3 outline-none"
                value={produto.nome}
                onChange={atualizarEstado}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="categoria" className="font-semibold text-slate-700">
                Categoria
              </label>
              <select
                id="categoria"
                name="categoria"
                className="rounded-lg border border-slate-300 p-3 outline-none"
                onChange={atualizarCategoria}
                value={produto.categoria?.id ?? 0}
              >
                <option value={0}>Selecione uma categoria</option>
                {categorias.map((categoria) => (
                  <option key={categoria.id} value={categoria.id}>
                    {categoria.descricao}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="descricao" className="font-semibold text-slate-700">
              Descricao
            </label>
            <textarea
              id="descricao"
              name="descricao"
              rows={4}
              className="rounded-lg border border-slate-300 p-3 outline-none"
              value={produto.descricao}
              onChange={atualizarEstado}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="flex flex-col gap-2">
              <label htmlFor="preco" className="font-semibold text-slate-700">
                Preco
              </label>
              <input
                type="number"
                step="0.01"
                id="preco"
                name="preco"
                className="rounded-lg border border-slate-300 p-3 outline-none"
                value={produto.preco}
                onChange={atualizarEstado}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="quantidade" className="font-semibold text-slate-700">
                Quantidade
              </label>
              <input
                type="number"
                id="quantidade"
                name="quantidade"
                className="rounded-lg border border-slate-300 p-3 outline-none"
                value={produto.quantidade}
                onChange={atualizarEstado}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="dataValidade" className="font-semibold text-slate-700">
                Data de Validade
              </label>
              <input
                type="date"
                id="dataValidade"
                name="dataValidade"
                className="rounded-lg border border-slate-300 p-3 outline-none"
                value={produto.dataValidade}
                onChange={atualizarEstado}
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-4 rounded-lg bg-cyan-700 py-3 font-semibold text-white hover:bg-cyan-800"
          >
            {id === undefined ? 'Cadastrar' : 'Atualizar'}
          </button>
        </form>
      </section>
    </main>
  )
}

export default FormProduto

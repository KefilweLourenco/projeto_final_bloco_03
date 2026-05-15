import { useEffect, useState } from 'react'
import type Produto from '../../../models/Produto'
import { buscar } from '../../../services/Service'
import CardProdutos from '../cardProdutos/CardProdutos'

function ListaProdutos() {
  const [produtos, setProdutos] = useState<Produto[]>([])

  async function buscarProdutos() {
    try {
      await buscar('/produtos', setProdutos)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    buscarProdutos()
  }, [])

  return (
    <main className="flex flex-1 justify-center bg-gradient-to-b from-cyan-50 to-slate-100 px-8 py-16">
      <section className="flex w-full max-w-6xl flex-col gap-8">
        <div className="flex flex-col gap-2 text-center">
          <h2 className="text-4xl font-bold text-cyan-950">Produtos</h2>
          <p className="text-slate-600">
            Lista de produtos da farmacia com categoria relacionada.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {produtos.map((produto) => (
            <CardProdutos key={produto.id} produto={produto} />
          ))}
        </div>
      </section>
    </main>
  )
}

export default ListaProdutos

import { Link } from 'react-router-dom'
import type Produto from '../../../models/Produto'

interface CardProdutosProps {
  produto: Produto
}

function CardProdutos({ produto }: CardProdutosProps) {
  return (
    <div className="flex w-full flex-col gap-4 rounded-2xl border border-cyan-100 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h3 className="text-2xl font-bold text-cyan-950">{produto.nome}</h3>
          <p className="text-slate-600">{produto.descricao}</p>
        </div>
        <span className="rounded-full bg-cyan-50 px-3 py-1 text-sm font-semibold text-cyan-800">
          R$ {Number(produto.preco).toFixed(2)}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 text-sm text-slate-600 md:grid-cols-3">
        <p>
          <span className="font-semibold text-slate-800">Categoria:</span>{' '}
          {produto.categoria?.descricao}
        </p>
        <p>
          <span className="font-semibold text-slate-800">Quantidade:</span>{' '}
          {produto.quantidade}
        </p>
        <p>
          <span className="font-semibold text-slate-800">Validade:</span>{' '}
          {produto.dataValidade}
        </p>
      </div>

      <div className="flex gap-4">
        <Link
          to={`/editarProduto/${produto.id}`}
          className="rounded-lg bg-amber-500 px-4 py-2 font-semibold text-white hover:bg-amber-600"
        >
          Editar
        </Link>
        <Link
          to={`/deletarProduto/${produto.id}`}
          className="rounded-lg bg-rose-600 px-4 py-2 font-semibold text-white hover:bg-rose-700"
        >
          Deletar
        </Link>
      </div>
    </div>
  )
}

export default CardProdutos

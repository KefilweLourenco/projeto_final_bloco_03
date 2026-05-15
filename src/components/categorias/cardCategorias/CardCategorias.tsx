import { Link } from 'react-router-dom'
import type Categoria from '../../../models/Categoria'

interface CardCategoriasProps {
  categoria: Categoria
}

function CardCategorias({ categoria }: CardCategoriasProps) {
  return (
    <div className="flex w-full flex-col gap-4 rounded-lg border border-slate-300 bg-white p-6 shadow">
      <h3 className="text-2xl font-bold text-cyan-900">{categoria.descricao}</h3>

      <div className="flex gap-4">
        <Link
          to={`/editarCategoria/${categoria.id}`}
          className="rounded bg-amber-500 px-4 py-2 font-semibold text-white hover:bg-amber-600"
        >
          Editar
        </Link>
        <Link
          to={`/deletarCategoria/${categoria.id}`}
          className="rounded bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
        >
          Deletar
        </Link>
      </div>
    </div>
  )
}

export default CardCategorias

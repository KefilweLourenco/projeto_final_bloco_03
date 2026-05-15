import type Categoria from './Categoria'

export default interface Produto {
  id: number
  nome: string
  descricao: string
  preco: number
  quantidade: number
  dataValidade: string
  categoria: Categoria | null
}

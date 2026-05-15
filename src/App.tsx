import { Route, Routes } from 'react-router-dom'
import DeleteCategoria from './components/categorias/deleteCategoria/DeleteCategoria'
import FormCategoria from './components/categorias/formCategoria/FormCategoria'
import ListaCategorias from './components/categorias/listaCategorias/ListaCategorias'
import Footer from './components/footer/Footer'
import Navbar from './components/navbar/Navbar'
import Home from './pages/home/Home'
import './App.css'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/categorias" element={<ListaCategorias />} />
        <Route path="/cadastrarCategoria" element={<FormCategoria />} />
        <Route path="/editarCategoria/:id" element={<FormCategoria />} />
        <Route path="/deletarCategoria/:id" element={<DeleteCategoria />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App

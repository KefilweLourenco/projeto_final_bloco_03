import { Route, Routes } from 'react-router-dom'
import Footer from './components/footer/Footer'
import Navbar from './components/navbar/Navbar'
import CadastrarCategoria from './pages/cadastrarCategoria/CadastrarCategoria'
import Categorias from './pages/categorias/Categorias'
import Home from './pages/home/Home'
import './App.css'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/categorias" element={<Categorias />} />
        <Route
          path="/cadastrarCategoria"
          element={<CadastrarCategoria />}
        />
      </Routes>
      <Footer />
    </div>
  )
}

export default App

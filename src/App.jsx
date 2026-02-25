import { BrowserRouter, Routes, Route } from "react-router-dom"
import Layout from "./layout/Layout"

import Inicio from "./pages/Inicio"
import Caracteristicas from "./pages/Caracteristicas"
import Historia from "./pages/Historia"
import julivilla from "./pages/julivilla"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Inicio />} />
          <Route path="caracteristicas" element={<Caracteristicas />} />
          <Route path="historia" element={<Historia />} />
          <Route path="julivilla" element={<julivilla />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App

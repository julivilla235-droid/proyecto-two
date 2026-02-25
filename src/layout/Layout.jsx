import Encabezado from "../components/Encabezado"
import Navbar from "../components/Navbar"
import Pie from "../components/Pie"
import { Outlet } from "react-router-dom"

const Layout = () => {
  return (
    <>
      <Encabezado />
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Pie />
    </>
  )
}

export default Layout
import { Route, Routes } from "react-router-dom"
import { Home } from "./pages/home/ui/Home"
import { ParcoursPage } from "./pages/parcours/ui/ParcoursPage"
import { UesPage } from "./pages/ues/ui/UesPage"
import { EtudiantsPage } from "./pages/etudiants/ui/EtudiantsPage"

export const AppRouter: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/parcours" element={<ParcoursPage />} />
      <Route path="/ues" element={<UesPage />} />
      <Route path="/etudiants" element={<EtudiantsPage />} />
    </Routes>
  )
}

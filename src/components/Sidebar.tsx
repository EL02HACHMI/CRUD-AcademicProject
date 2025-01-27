import { Home, ListOrdered, GraduationCap } from "lucide-react"
import { NavLink } from "react-router-dom"
import { Button } from "./Button"
import React from "react"

type SidebarProps = {
  onToggleSidebar: () => void
  isSidebarOpen: boolean
}

export const Sidebar: React.FC<SidebarProps> = ({
  onToggleSidebar,
  isSidebarOpen,
}) => {
  return (
    <aside
      className={`fixed left-0 top-0 h-full w-72 bg-primary p-4 transition-all  ${
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      } md:translate-x-0`}
    >
      <div className="flex justify-between items-center">
        <Button onClick={onToggleSidebar} size="icon">
          X
        </Button>
      </div>
      <nav className="mt-8 space-y-4">
        <NavLink
          to="/"
          className="flex items-center text-white hover:text-gray-300"
        >
          <Home className="mr-2" /> Accueil
        </NavLink>
        <NavLink
          to="/parcours"
          className="flex items-center text-white hover:text-gray-300"
        >
          <ListOrdered className="mr-2" /> Parcours
        </NavLink>
        <NavLink
          to="/ues"
          className="flex items-center text-white hover:text-gray-300"
        >
          <GraduationCap className="mr-2" /> UEs
        </NavLink>
        <NavLink
          to="/etudiants"
          className="flex items-center text-white hover:text-gray-300"
        >
          <GraduationCap className="mr-2" /> Etudiants
        </NavLink>
      </nav>
    </aside>
  )
}

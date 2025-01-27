import { useState, useEffect, useCallback } from "react"
import { AppRouter } from "./AppRouter"
import { Sidebar } from "./components/Sidebar"
import { SearchBar } from "./components/SearchBar"
import "./index.css"

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isSearchBarOpen, setIsSearchBarOpen] = useState(false)

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  const closeSearchBar = useCallback(() => {
    setIsSearchBarOpen(false)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key === "k") {
        event.preventDefault()
        setIsSearchBarOpen(!isSearchBarOpen)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isSearchBarOpen])

  return (
    <div className="flex relative">
      <Sidebar onToggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />
      <div
        className="flex-1 ml-72 p-4 transition-all"
        style={{ marginLeft: isSidebarOpen ? "72px" : "" }}
      >
        <AppRouter />
        <SearchBar isOpen={isSearchBarOpen} onClose={closeSearchBar} />
      </div>
    </div>
  )
}

export default App

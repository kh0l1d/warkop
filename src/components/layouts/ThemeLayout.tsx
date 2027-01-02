import type { ReactNode } from "react"
import { useTheme } from "../../context/ThemeContext"

type ThemeLayoutProps = {
  children: ReactNode
}

const ThemeLayout = ({children}: ThemeLayoutProps) => {
  const {theme, toggleTheme} = useTheme()
  return (
    <div style={{
      minHeight: "100vh",
      padding: 16,
      backgroundColor: theme === "dark" ? "#111" : "#f5f5f5",
      color: theme === "dark" ? "#fff" : "#111",
    }}>

      <button onClick={toggleTheme}>
        Ganti Tema ({theme === "dark" ? "Gelap" : "Terang"})
      </button>
      {children}
    </div>
  )
}

export default ThemeLayout
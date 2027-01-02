import { useRef, useState } from "react"
import { useTheme } from "../../context/ThemeContext"

const Header = () => {
  const {theme, toggleTheme} = useTheme()
  const [search, setSearch] = useState("")
  const namaWarkop = "Warkop mang Adi"

  const searchInputRef = useRef<HTMLInputElement>(null)

  const totalHarga = cart.reduce((sum, item) => sum + item.price, 0)

  function handleFocusSearch() {
    searchInputRef.current?.focus()
  }
  return (
    <div>
      <button onClick={toggleTheme}>
        Ganti Tema ({theme === "dark" ? "Gelap" : "Terang"})
      </button>
      <h1>{namaWarkop}</h1>

      <input 
        ref={searchInputRef}
        className="p-3"
        type="text" 
        placeholder="cari menu..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={handleFocusSearch}>Fokus Cari</button>

      <p>Keranjang <strong>{cart.length} item</strong> -- Total: {
        totalHarga.toLocaleString("id-ID", {
          style: "currency",
          currency: "IDR",
          minimumFractionDigits: 0
        })
      }</p>
    </div>
  )
}

export default Header
import { useState } from "react"

type MenuItemProps = {
  name: string,
  price: number,
  stock: number,
  onAddToCart: () => void
}
const MenuItem = ({name, price, stock, onAddToCart}: MenuItemProps) => {
  const [isFav, setIsFav] = useState(false)

  function handleToggleFav() {
    setIsFav(!isFav)
  }
  return (
    <div className="border-b-blue-800 border-solid p-5">
      <h3>{name}</h3>
      <p>harga: {price.toLocaleString("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0
      })}</p>

      {stock > 0 ? (
        <span className="text-green-500">Tersedia: ({stock})</span>
      ) : (
        <span className="text-red-400">Habis</span>
      )}

      <div>
        <button onClick={handleToggleFav} className="p-3 bg-blue-800">{isFav ? "❤️ Favorit" : "🤍 Suka"}</button>
      </div>
      <div>
        <button onClick={onAddToCart} className="p-3 bg-yellow-600" disabled={stock <= 0}>+ keranjang</button>
      </div>
    </div>
  )
}

export default MenuItem
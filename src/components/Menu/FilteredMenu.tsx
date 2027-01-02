import { memo } from "react"
import type { Menu } from "../types/menu"
import MenuItem from "./MenuItem"
import { Link } from "react-router-dom"


type FilteredMenuProps = {
  menus: Menu[],
  searchQuery: string,
  onAddToCart: (menu: Menu) => void,
  handleRemoveFromCart: (id: number) => void,
  handleClearCart: () => void
}

const FilteredMenu = ({menus, searchQuery, onAddToCart, handleRemoveFromCart, handleClearCart}: FilteredMenuProps) => {
  console.log("FilteredMenu dirender")
  return (
    <>
      {menus.length > 0 ? (
        menus.map((menu) => (
          <>
            <MenuItem
              key={menu.id} 
              name={menu.name} 
              price={menu.price} 
              stock={menu.stock} 
              onAddToCart={() => onAddToCart(menu)}
            />
            <Link to={`/menu/${menu.id}`} className="text-sm text-amber-400 underline">
              Lihat Detail
            </Link>
          </>
        ))
      ) : (
        <p>Menu "{searchQuery}" tidak ditemukan.</p>
      )}

      {menus.map((menu) => (
        <div key={menu.id}>
          <span>{menu.name}</span>
          <button onClick={() => handleRemoveFromCart(menu.id)}>Hapus</button>
        </div>
      ))}

      <button onClick={() => handleClearCart}>Kosongkan Keranjang</button>
    </>
  )
}

export default memo(FilteredMenu) 
import { Link, useParams } from "react-router-dom"

type Menu = {
  id: number,
  name: string,
  price: number
}

type MenuDetailProps = {
  menus: Menu[]
}


const MenuDetail = ({menus}:MenuDetailProps) => {
  const {id} = useParams<{id: string}>()

  const menu = menus.find((item) => item.id === Number(id))

  if (!menu) {
    return (
      <>
        <h2>Menu tidak ditemukan</h2>
        <Link to="/" className="text-amber-400 underline">
          ← Kembali ke Daftar Menu
        </Link>
      </>
    )
  }
  return (
    <div className="space-y-2">
      <h2>Detail Menu: {menu.name}</h2>
      <p>ID Menu: {menu.id}</p>
      <p>Harga: {menu.price.toLocaleString("id-ID")}</p>

      <Link to="/" className="inline-block text-amber-400 underline">
        ← Kembali ke Daftar Menu
      </Link>
    </div>
  )
}

export default MenuDetail
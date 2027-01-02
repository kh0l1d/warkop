import { NavLink, Outlet } from "react-router-dom"

const MainLayout = () => {
  console.log("mainlayout di render!")
  return (
    <>
      <nav className="flex gap-4 mb-4">
        {/* NavLink otomatis mengirim objek { isActive } ke fungsi className */}
        <NavLink
          to="/"
          // Jika URL cocok dengan "/", teks jadi kuning tebal; jika tidak, jadi abu-abu
          className={({ isActive }) =>
            isActive ? "font-bold text-amber-400 underline" : "text-neutral-400"
          }
        >
          Menu
        </NavLink>

        <NavLink
          to="/checkout"
          // Jika URL cocok dengan "/checkout", penanda aktif otomatis berpindah ke sini
          className={({ isActive }) =>
            isActive ? "font-bold text-amber-400 underline" : "text-neutral-400"
          }
        >
          Checkout (NavLink)
        </NavLink>
      </nav>

      <main>
        <Outlet/>
      </main>
    </>
  )
}

export default MainLayout
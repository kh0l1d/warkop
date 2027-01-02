import { useMemo, useRef } from "react"
import { useSearchParams } from "react-router-dom"
import type { Menu } from "../types/menu"


const useSearch = (menus: Menu[]) => {
  const [searchParams, setSearchParams] = useSearchParams()

  const searchQuery = searchParams.get("q") ?? ""

  const handleSearchChange = (value: string) => {
    if (value.trim() === "") {
      setSearchParams({}, {replace: true})
    } else {
      setSearchParams({q: value}, {replace: true})
    }
  }
  
  const searchInputRef = useRef<HTMLInputElement>(null)

  const filteredMenu = useMemo(() => {
    console.log("menu di filter")
    return menus.filter((menu) => {
      return menu.name.toLowerCase().includes(searchQuery.toLowerCase())
    })
  }, [menus, searchQuery]) 

  function handleFocusSearch() {
    searchInputRef.current?.focus()
  }
  return {
    searchQuery, handleSearchChange, searchInputRef, filteredMenu, handleFocusSearch,
  }
}

export default useSearch
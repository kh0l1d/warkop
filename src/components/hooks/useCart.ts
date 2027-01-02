import { useCallback, useEffect, useReducer, useState } from "react"
import type { OrderMenu } from "../types/menu"

type CartAction = { type: "ADD", item: Omit<OrderMenu, "qty"> } | { type: "REMOVE", id: number } | { type: "CLEAR", }

function cartReducer(state: OrderMenu[], action: CartAction): OrderMenu[] {
  switch (action.type) {
    case "ADD": {
      const existing = state.find((i) => i.id === action.item.id)

      if(existing) {
        return state.map((i) => i.id === action.item.id ? { ...i, qty: i.qty + 1} : i)
      }
      return [...state, {...action.item, qty: 1}]
    }
    case "REMOVE": {
      return state.map((i) => i.id === action.id ? {...i, qty: i.qty - 1} : i).filter((item) => item.qty > 0);
    }
    case "CLEAR":
      return []
    default: 
      return state
  }
}


const useCart = (key: string, initialValue: OrderMenu[]) => {
  const [cart, dispatch] = useReducer(cartReducer, initialValue, initCart)
  const [toast, setToast] = useState("")

  const totalHarga = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const totalItem = cart.reduce((sum, item) => sum + item.qty, 0)

  const handleAddToCart = useCallback((menu: Omit<OrderMenu, "qty">) => {
    dispatch({
      type: "ADD",
      item: {id: menu.id, name: menu.name, price: menu.price }
    })
    setToast(`${menu.name} ditambahkan ke keranjang!`)
  }, [dispatch, setToast]) 

  const handleRemoveFromCart = useCallback((id: number) => {
    dispatch({
      type: "REMOVE",
      id
    })
  },[dispatch])

  const handleClearCart = useCallback(() => {
    dispatch({ type: "CLEAR" })
  }, [dispatch])

  function initCart() {
    const saved = localStorage.getItem(key)
    if(!saved) return []

    try {
      return JSON.parse(saved) as OrderMenu[]
    } catch {
      return []
    }
  }





  useEffect(() => {
    document.title = cart.length > 0 ? `(${cart.length}) Warkop` : "Warkop"
  }, [cart.length])

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(cart))
  }, [key, cart])

  useEffect(() => {
    if(!toast) return
    
    const timer = setTimeout(() => {
      setToast("")
    }, 2000)

    return () => {
      clearTimeout(timer)
    }
  }, [toast])
  
  return {cart, toast, totalHarga, totalItem, handleAddToCart, handleRemoveFromCart, handleClearCart}
}

export default useCart
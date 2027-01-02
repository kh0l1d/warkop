import { useState, type FormEvent } from "react"
import { useNavigate } from "react-router-dom"
import { sumbitOrder, type OrderPayload, type PaymentMethod } from "../api/orderApi"
import type { OrderMenu } from "../types/menu"
import { useMutation, useQueryClient } from "@tanstack/react-query"

type UseOrderParams = {
  cart: OrderMenu[]
  totalHarga: number
  handleClearCart: () => void
  setIsCheckoutOpen: (isOpen: boolean) => void
}

export const useOrder = ({
  cart,
  totalHarga,
  handleClearCart,
  setIsCheckoutOpen,
}: UseOrderParams) => {
  const [customerName, setCustomerName] = useState("")
  const [note, setNote] = useState("")
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("tunai")
  const [formError, setFormError] = useState<string | null>(null)

  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: (payload: OrderPayload) => sumbitOrder(payload, false),
    onSuccess: (response) => {
      console.log("Response server: ", response);

      queryClient.invalidateQueries({queryKey:["menus"]})

      setCustomerName("")
      setNote("")
      setPaymentMethod("tunai")
      setIsCheckoutOpen(false)
      handleClearCart()
      navigate("/sukses", {replace: true})
    }
  })

  const handleSubmitOrder = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (cart.length === 0) {
      setFormError("Keranjang masih kosong")
      return
    }

    if (customerName.trim() === "") {
      setFormError("Nama pemesan wajib di isi")
      return
    }

    setFormError(null)

    mutation.mutate({
      customerName: customerName.trim(),
      note: note.trim(),
      paymentMethod,
      menus: cart,
      totalPrice: totalHarga
    })
  }
  
  return {
    customerName,
    setCustomerName,
    note,
    setNote,
    paymentMethod,
    setPaymentMethod,
    formError,
    submitError: mutation.error ? mutation.error.message : null,
    isSubmitting: mutation.isPending,
    handleSubmitOrder,
  }
}

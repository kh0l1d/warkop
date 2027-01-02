import type { OrderMenu } from "../types/menu"

export type PaymentMethod = "tunai" | "qris" | "transfer"

export type OrderPayload = {
  customerName: string,
  note: string,
  paymentMethod: PaymentMethod
  menus: OrderMenu[],
  totalPrice: number
}

export type OrderResponse = {
  orderId: string,
  createAt: string
}

export function sumbitOrder(payload: OrderPayload, shouldFail = false):Promise<OrderResponse> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Gagal mengirim pesanan. Silahkan coba lagi"))
        return
      }

      console.log("POST /api/orders terkirim: ", payload);

      resolve({
        orderId: `ORD-${Date.now()}`,
        createAt: new Date().toISOString()
      })
    }, 1500)
  })
}


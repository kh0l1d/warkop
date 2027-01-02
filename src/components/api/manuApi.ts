import { DATA_MENU } from "../../data/DATA_MENU";
import type { Menu } from "../types/menu";

export function fetchMenus(signal: AbortSignal, shouldFail= false):Promise<Menu[]> {
  return new Promise((resolve, reject) => {
    if(signal.aborted) {
      reject(new DOMException("Request dibatalkan", "AbortError"))
      return
    }

    const timer = setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Gagal mengambil data dari server"))
      } else {
        resolve(DATA_MENU)
      }
    }, 1500)

    signal.addEventListener("abort", () => {
      clearTimeout(timer)
      reject(new DOMException("Request dibatalkan", "AbortError"))
    })
  })
}
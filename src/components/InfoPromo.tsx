import { use } from "react"

const ambilPromo = (): Promise<string> => {
  return new Promise((resolve) => {
    throw new Error("server promo sedang gangguan!")
    setTimeout(() => {
      resolve("Promo Hari Ini: Kopi + Es Teh diskon 20%!")
    }, 2000)
  })
}

const promoPromise = ambilPromo()


const InfoPromo = () => {
  const pesan = use(promoPromise)
  return <p>{pesan}</p>
}

export default InfoPromo
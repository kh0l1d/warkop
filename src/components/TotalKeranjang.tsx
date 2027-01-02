import { memo } from "react"

type KeranjangProps = {
  totalHarga: number,
  totalItem: number
}

const TotalKeranjang = ({totalHarga, totalItem}:KeranjangProps) => {
  return (
    <>
    {console.log("total kerangjang di render")}
      <p>Keranjang <strong>{totalItem} item</strong> -- Total: {
        totalHarga.toLocaleString("id-ID", {
          style: "currency",
          currency: "IDR",
          minimumFractionDigits: 0
        })
      }</p>
    </>
  )
}

export default memo(TotalKeranjang)
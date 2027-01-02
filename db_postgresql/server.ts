import express from "express"
import menuRoutes from "./features/menu/route"


const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

app.use("/api/menus", menuRoutes)


app.listen(PORT, () => {
  console.log(`server running in PORT: ${PORT}`);
})
import { Router } from "express";
import { create, deleteMenu, getAll, updateStock } from "./controller";

const router = Router()

router.post("/", create)
router.get("/",getAll)
router.patch("/:id/stock", updateStock)
router.delete("/:id/menu", deleteMenu)

export default router
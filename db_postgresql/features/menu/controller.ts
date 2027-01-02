import { Request, Response } from "express";
import { db } from "../../src/prisma/db"

export const create = async (req: Request, res: Response) => {
  const { name, category, price, stock } = req.body

  if (!name || !category || !price || !stock) {
    throw new Error("message: name, category, price, dan stock harus di isi")
  }

  try {
    const response = await db.orm.public.Menus.create({
      name,
      category,
      price,
      stock,
    })

    res.status(201).json({
      message: "adding menu success",
      data: response
    })

  } catch (error) {
    console.error("Gagal memuat menu: ", error)
    res.status(501).json({
      message: "Terjadi kesalahan saat memuat menu"
    })
  }
}

export const getAll = async (req: Request, res: Response) => {
  try {
    const response = await db.orm.public.Menus.where({isAvailable: true}).all()

    res.status(201).json({
      message: "list menu",
      response
    })
  } catch (error) {
    console.error("Gagal memuat menu: ", error)
    res.status(501).json({
      message: "Terjadi kesalahan saat memuat menu"
    })
  }
}

export const updateStock = async (req: Request<{ id: string }>, res: Response) => {
  const id = Number(req.params.id)
  const {stock} = req.body

  if (Number.isNaN(id) || typeof stock !== "number" || stock < 0) {
    res.status(400).json({
      message: "id dan stock (angka >= 0) harus diisi",
    });
    return;
  }

  try {
    const updated = await db.orm.public.Menus.where({id}).updateFirst({stock})

    res.status(201).json({
      message: "stock updated",
      data: updated
    })
  } catch (error) {
    console.error("Gagal update stock:", error);
    res.status(500).json({
      message: "Terjadi kesalahan saat mengubah stock",
    });
  }
}

export const deleteMenu = async (req: Request<{ id: string }>, res: Response) => {
  const id = Number(req.params.id)
  if (Number.isNaN(id)) {
    res.status(400).json({
      message: "menu tdk ada",
    });
    return;
  }

  try {
    const menu = await db.orm.public.Menus.where({ id }).first()

    if (!menu) {
      res.status(400).json({message: "menu tdk di temukan"})
    }

    const isOrder = await db.orm.public.OrderItems.where({ menuId: id }).first()
    if (isOrder) {
      const deactivated = await db.orm.public.Menus.where({id}).updateFirst({
        isAvailable: false
      })
      res.status(200).json({message: "menu sudah tidak ada", data: deactivated})
      return
    }

    const deleted = await db.orm.public.Menus.where({id}).deleteFirst()

    if (!deleted) {
    res.status(404).json({ message: "Menu tidak ditemukan" });
    return;
  }
    
    res.status(201).json({
      message: "menu berhasil di hapus",
      data: deleted
    })
  } catch (error) {
    console.error("menu gagal di hapus:", error);
    res.status(500).json({
      message: "Terjadi kesalahan saat mengubah stock",
    });
  }
}
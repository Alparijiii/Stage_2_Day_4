import { Request, Response } from "express";
import { prisma } from "../connection/client";

export const createSupplier = async (req: Request, res: Response, next: any) => {
  try {
    const { name } = req.body;
    if (!name) throw { status: 400, message: "Nama supplier wajib diisi." };
    const supplier = await prisma.supplier.create({
      data: { name },
    });
    res.status(201).json({
      success: true,
      message: `Supplier "${supplier.name}" berhasil ditambahkan.`,
      data: supplier,
    });
  } catch (error) {
    next(error);
  }
};

export const getSuppliers = async (req: Request, res: Response, next: any) => {
  try {
    const suppliers = await prisma.supplier.findMany({
      include: {
        products: true,
      },
    });
    res.status(200).json({
      success: true,
      message: "Daftar semua supplier berhasil diambil.",
      data: suppliers,
    });
  } catch (error) {
    next(error);
  }
};

export const getSupplier = async (req: Request, res: Response, next: any) => {
  try {
    const { id } = req.params;
    const supplier = await prisma.supplier.findUnique({
      where: { id: Number(id) },
      include: { products: true },
    });
    if (!supplier) throw { status: 404, message: "Supplier tidak ditemukan." };
    res.status(200).json({
      success: true,
      data: supplier,
    });
  } catch (error) {
    next(error);
  }
};

export const updateSupplier = async (req: Request, res: Response, next: any) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const updated = await prisma.supplier.update({
      where: { id: Number(id) },
      data: { name },
    });
    res.status(200).json({
      success: true,
      message: `Supplier dengan ID ${id} berhasil diperbarui.`,
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteSupplier = async (req: Request, res: Response, next: any) => {
  try {
    const { id } = req.params;
    await prisma.supplier.delete({
      where: { id: Number(id) },
    });
    res.status(200).json({
      success: true,
      message: `Supplier dengan ID ${id} berhasil dihapus.`,
    });
  } catch (error) {
    next(error);
  }
};
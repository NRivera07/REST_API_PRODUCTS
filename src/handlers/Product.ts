import { Request, Response } from "express";
import Product from "../models/Product.model";

export const getProducts = async (req: Request, resp: Response) => {
  try {
    const products = await Product.findAll();
    resp.json({
      data: products,
    });
  } catch (error) {
    console.log(error);
  }
};
interface Params {
  id: number;
}

export const getProductById = async (req: Request<Params>, resp: Response) => {
  try {
    const { id } = req.params;

    const product = await Product.findByPk(id);

    if (!product) {
      resp.status(404).json({
        error: "Producto no encontrado",
      });
    }

    resp.json({ data: product });
  } catch (error) {
    console.log(error);
  }
};
export const createProduct = async (req: Request, resp: Response) => {
  const product = await Product.create(req.body);
  resp.json({
    data: product,
  });
};
export const updateProduct = async (req: Request<Params>, resp: Response) => {
  const { id } = req.params;

  const product = await Product.findByPk(id);

  if (!product) {
    resp.status(404).json({
      error: "Producto no encontrado",
    });
  }

  await product.update(req.body);
  await product.save();

  resp.json({
    data: product,
  });
};
export const updateAvailabilityProduct = async (
  req: Request<Params>,
  resp: Response
) => {
  const { id } = req.params;

  const product = await Product.findByPk(id);

  if (!product) {
    resp.status(404).json({
      error: "Producto no encontrado",
    });
  }

  product.availability = !product.dataValues.availability;
  await product.save();

  resp.json({
    data: product,
  });
};
export const deleteProduct = async (req: Request<Params>, resp: Response) => {
  const { id } = req.params;

  const product = await Product.findByPk(id);

  if (!product) {
    resp.status(404).json({
      error: "Producto no encontrado",
    });
  }

  await product.destroy();
  resp.json({
    data: "El producto ha sido elimindao",
  });
};

import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getProductById,
  getProducts,
  updateAvailabilityProduct,
  updateProduct,
} from "./handlers/Product";
import { body, param } from "express-validator";
import { handleInputErrors } from "./middleware";

const router = Router();

router.get("/", getProducts);
router.get(
  "/:id",
  param("id").isInt().withMessage("Id no válido"),
  handleInputErrors,
  getProductById
);
router.post(
  "/",
  body("name").notEmpty().withMessage("El nombre del producto es obligatorio"),
  body("price")
    .isNumeric()
    .withMessage("El valor no es válido")
    .custom((value) => value > 0)
    .withMessage("El precio debe ser mayor a 0")
    .notEmpty()
    .withMessage("El precio del producto es obligatorio"),
  handleInputErrors,
  createProduct
);
router.put(
  "/:id",
  param("id").isInt().withMessage("Id no válido"),
  body("name").notEmpty().withMessage("El nombre del producto es obligatorio"),
  body("price")
    .isNumeric()
    .withMessage("El valor no es válido")
    .custom((value) => value > 0)
    .withMessage("El precio debe ser mayor a 0")
    .notEmpty()
    .withMessage("El precio del producto es obligatorio"),
  body("availability")
    .isBoolean()
    .withMessage("La disponibilidad no es válida"),
  handleInputErrors,
  updateProduct
);
router.patch(
  "/:id",
  param("id").isInt().withMessage("Id no válido"),
  handleInputErrors,
  updateAvailabilityProduct
);
router.delete(
  "/:id",
  param("id").isInt().withMessage("Id no válido"),
  handleInputErrors,
  deleteProduct
);

export default router;

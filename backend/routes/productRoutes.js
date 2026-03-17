import { Router } from "express";
import Product from "../models/Product.js";
import { getAllProducts, getProductById } from "../controllers/productController.js";


const router = Router()

router.get("/", getAllProducts);

router.get("/:id", getProductById);

export default router
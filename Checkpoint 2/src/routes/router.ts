import express from "express";

import { getProduct, getProducts, createProduct, updateProduct, deleteProduct, filterProducts} from "../controllers/product";
import { createUser, getUsers, userPoints } from "../controllers/user";
import { transferPoints } from "../controllers/transaction"
import { createOrder } from "../controllers/order";
import { getSupplier, getSuppliers, createSupplier, updateSupplier, deleteSupplier } from "../controllers/supplier";
import { updateStock } from "../controllers/update-stock";
import { adjustStocks } from "../controllers/adjust-stock";

export const router = express.Router()

router.post('/users', createUser)
router.get('/users', getUsers)

router.get("/products", getProducts, filterProducts);
router.get("/product/:id", getProduct);
router.post("/product", createProduct);
router.put("/product/:id", updateProduct);
router.delete("/product/:id", deleteProduct);

router.get("/user-points/:id", userPoints);
router.post("/transfer-points", transferPoints);

router.post("/order", createOrder);

router.get("/suppliers", getSuppliers);
router.get("/supplier/:id", getSupplier);
router.post("/supplier", updateSupplier);
router.put("/supplier/:id", updateSupplier);
router.delete("/supplier/:id", deleteSupplier);

router.post("/stocks", updateStock);

router.post("/suppliers/stocks", adjustStocks)

export default router;
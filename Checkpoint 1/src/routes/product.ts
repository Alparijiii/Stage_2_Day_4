import express from "express";
import { getProduct, getProducts, createProduct, updateProduct, deleteProduct, filterProducts} from "../controllers/product";
import { createUser, getUsers, userPoints } from "../controllers/user";
import { transferPoints } from "../controllers/transaction"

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

export default router;
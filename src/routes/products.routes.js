import productControllers from "../controllers/products.controller.js";
import { Router } from "express";
const router = Router();
router.get("/getAll", productControllers.getAll);
router.get("/getOne/:barcode",productControllers.getOne);
router.post("/insertOne", productControllers.insertOne);
router.put ("/updateOne/:Barcode",productControllers.updateOne);
router.delete("/deleteOne/:barcode",productControllers.deletedOne);
export default router;
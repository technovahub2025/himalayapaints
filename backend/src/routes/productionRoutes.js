import { Router } from "express";
import { createProductionBatch, deleteProductionBatches, getProductionBatches, getNextBatchNo } from "../controllers/productionController.js";
const router = Router();
router.get("/", getProductionBatches);
router.get("/next-batch-no", getNextBatchNo);
router.post("/", createProductionBatch);
router.delete("/", deleteProductionBatches);
export default router;

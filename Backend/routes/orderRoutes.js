import express from "express";
import {
  getorders,
  getorder,
  createOrder,
  updateOrder,
  deleteOrder
} from "../controllers/orderController.js";

const router = express.Router();

router.get("/", getorders);        // GET ALL
router.get("/:id", getorder);      // GET BY ID
router.post("/", createOrder);     // CREATE
router.put("/:id", updateOrder);   // UPDATE
router.delete("/:id", deleteOrder);// DELETE

export default router;

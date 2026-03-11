import express from "express";
import {
  getCars,
  getCar,
  createCar,
  updateCar,
  deleteCar
} from "../controllers/carController.js";

const router = express.Router();

router.get("/", getCars);           // GET ALL
router.get("/:id", getCar);         // GET BY ID
router.post("/", createCar);        // CREATE
router.put("/:id", updateCar);      // UPDATE
router.delete("/:id", deleteCar);   // DELETE

export default router;

import { Router } from "express";
import { cityController } from "../controllers/cityController";

const router = Router();

router.get("/cities", cityController.getAllCities);
router.get("/cities/:id", cityController.getCityById);
router.post("/cities", cityController.createCity);
router.put("/cities/:id", cityController.updateCity);
router.delete("/cities/:id", cityController.deleteCity);

export default router;

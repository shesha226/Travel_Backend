import { Router } from "express";
import * as countryController from "./country.controller";

const router = Router();

router.get("/", countryController.getAllContries);
router.get("/", countryController.getCountryById);
router.post("/", countryController.CreateCountry);
router.put("/", countryController.updateCountry);
router.delete("/", countryController.deleteCountry);

export default router;
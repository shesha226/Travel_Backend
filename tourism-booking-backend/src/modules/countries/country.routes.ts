import { Router } from "express";
import * as countryController from "./country.controller";
import { validate } from "../../middlewares/validate.middleware";
import {createCountrySchema,updateCountrySchema} from "../countries/country.validator"

const router = Router();

router.get("/", countryController.getAllContries);
router.get("/", countryController.getCountryById);
router.post("/",validate(createCountrySchema), countryController.CreateCountry);
router.put("/", validate(updateCountrySchema),countryController.updateCountry);
router.delete("/", countryController.deleteCountry);

export default router;
import { createCustomerProfileSchema, updateCustomerProfileSchema } from './customer-profile.validator';
import { Router } from "express";
import * as CustomerController from "./customer-profile.controller";
import { validate } from "../../middlewares/validate.middleware";


const router = Router();

router.get("/", CustomerController.getAllCustomers);
router.get("/", CustomerController.getCustomerByID);
router.post("/",validate(createCustomerProfileSchema),CustomerController.createCustomer);
router.patch( "/:id",validate(updateCustomerProfileSchema),CustomerController.updateCustomer);
router.delete("/", CustomerController.deleteCustomer);

export default router;
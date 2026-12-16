import { Router } from "express";
import * as CustomerController from "./customer-profile.controller";

const router = Router();

router.get("/", CustomerController.getAllCustomers);
router.get("/", CustomerController.getCustomerByID);
router.post("/", CustomerController.createCustomer);
router.put("/", CustomerController.updateCustomer);
router.delete("/", CustomerController.deleteCustomer);

export default router;
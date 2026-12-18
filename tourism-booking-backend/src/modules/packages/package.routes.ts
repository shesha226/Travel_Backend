import { Router } from "express";
import { validate } from "../../middlewares/validate.middleware";

import {
    createPackageSchema,
    updatePackageSchema
} from "./package.validator";
import * as PackageController from "./package.controller";

const router = Router();

router.get("/",
    PackageController.getAllPackages
);

router.get("/id",
    PackageController.getPackageById
);

router.get(
    "/slug/:slug",
    PackageController.getPackageBySlug
);
router.post(
    "/",
    validate(createPackageSchema),
    PackageController.createPackage
);

router.put(
    "/:id",
    validate(updatePackageSchema),
    PackageController.updatePackage
);
router.delete("/",
    PackageController.deletePackage);
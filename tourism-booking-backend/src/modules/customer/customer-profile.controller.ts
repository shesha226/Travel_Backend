import { Country } from './../countries/country.repository';
import type { Request, Response, NextFunction } from "express";
import * as CustomerProfile from './customer-profile.service';
import type {
    CreateCustomerProfileData,
    UpdateCustomerProfileData,
} from "./customer-profile.repository"

export async function getAllCustomers(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
        const customers = await CustomerProfile.getAllCustomers();
        res.status(200).json({
            success: true,
            message: "Customer Recived Succefully",
            data: customers,
        })
    } catch (error) {
        next(error);
    }

}
 export async function getCustomerByID(
        req: Request,
        res: Response,
        next:NextFunction
    ): Promise<void>{
        try {
            const { id } = req.params;
            if (typeof id !== "string") {
                res.status(400).json({
                    success: false,
                    message: "Invalied Customer ID",
                })
                return;
            }

            const customer = await CustomerProfile.getCustomerById(id);
            res.status(200).json({
                success: true,
                message: "Customer Recived Successfully",
                data: customer,
            });
        } catch (error) {
            next(error)
        }
    }
    

export async function createCustomer(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const data = req.body as Omit<CreateCustomerProfileData, "id">;

        const customer = await CustomerProfile.createCustomer(data);

        return res.status(201).json({
            message: "Customer Created Successfully",
            data: customer,
        });
    } catch (error) {
        next(error);
    }
}

export async function updateCustomer(
    req: Request,
    res: Response,
    next:NextFunction,
): Promise<void>{
    try {
        const { id } = req.params;
        if (typeof id !== "string") {
            res.status(400).json({
                sccess: false,
                message: "Invalid country ID",

            });
            return;
        }

        const customer = await CustomerProfile.updateCustomer(id, req.body);
        res.status(200).json({
            success: true,
            message: "Customer Update Succefully",
            data:customer
        })
    } catch (error) {
        next(error);
    }
}

export async function deleteCustomer(
    req: Request,
    res: Response,
    next:NextFunction
):Promise < void> {
    try{
        const { id } = req.params
        if (typeof id !== "string" || !id.trim()) {
            res.status(400).json({
                success: false,
                message: "Invalied ID"
            });
            return;
        }

        const Customer = await CustomerProfile.getCustomerById(id);
        if (!Customer) {
            res.status(404).json({
                success: false,
                message:"Customer not found"
            })
            return;
        }
        const customer = await CustomerProfile.deleteCustomer(id);
        res.status(200).json({
            success: true,
            message: "Customer Delete Successfully",
            data : customer
        });
        
    }catch (error) {
            next(error);
        }
}
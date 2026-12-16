import { error } from 'console';
import type { Request,Response,NextFunction } from "express";
import * as CountryService from './country.service';


export async function getAllContries(req: Request, res: Response, next: NextFunction): Promise<void>{
    try {
        const countries = await CountryService.getAllCountries();
        res.status(200).json({
            success: true,
            message: "Countries retrieved successfully",
            data: countries
        });
    } catch (error) {
        next(error);
    }
}

export async function getCountryById(
    req: Request,
    res: Response,
    next:NextFunction
): Promise<void>{
    try {
        const { id } = req.params;

        if (typeof id !== "string") {
    res.status(400).json({
        success: false,
        message: "Invalid country ID",
    });
    return;
}

        const country = await CountryService.getCountryById(id);
        res.status(200).json({
            success: true,
            message: "Country retrieved successfully",
            data: country,
        });
    } catch (error) {
        next(error)
    }
}

export async function CreateCountry(req: Request, res: Response, next: NextFunction): Promise<void>{
    try {
        const Country = await CountryService.CreateCountry(req.body);
        res.status(201). json({
            success: true,
            message: "Country created successfully",
            data: Country,
        });
    } catch (error) {
        next(error);
    }
}

export async function updateCountry(
    req: Request,
    res: Response,
    next:NextFunction
): Promise<void> {
    try {
        const { id } = req.params;
        
             if (typeof id !== "string") {
    res.status(400).json({
        success: false,
        message: "Invalid country ID",
    });
    return;
}

        const country = await CountryService.updateCountry(id, req.body);


        res.status(200).json({
             
            success: true,
            message: "country update Succesfully",
            data : country
        
        });
    }
    catch (error) {
            next(error);
        }

   
}

export async function deleteCountry(
    req: Request,
    res: Response,
    next: NextFunction): Promise<void>{
    try {
        const { id } = req.params
        if (typeof id !== "string" || !id.trim()) {
            res.status(400).json({
                success: false,
                message: "Invalid ID",
            });
            return;
        }

        const Country = await CountryService.getCountryById(id);
        if (!Country) {
            res.status(404).json({
               success: false,
                message: "Country not found", 
            })
            return;
        }
        await CountryService.deleteCountry(id);
        res.status(200).json({
            success: true,
            message: "Country deleted successfully",
        });
    } catch (error) {
        next(error);
    }
    
}
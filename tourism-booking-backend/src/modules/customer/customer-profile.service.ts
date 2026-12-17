import { randomUUID } from "crypto";
import * as CustomerRepository from "./customer-profile.repository";


import type {
    CreateCustomerProfileData,
    UpdateCustomerProfileData,
    CustomerProfile
} from "./customer-profile.repository"


export async function getAllCustomers(): Promise < CustomerProfile[] > {
    return await CustomerRepository.findAll()
    
}

export async function getCustomerById(id: string): Promise<CustomerProfile >{
    const Customer = await CustomerRepository.findById(id);

    if (!Customer) {
        throw new Error("Customer Not FOund");
    }
    return Customer
    
}

export async function createCustomer(
    data: Omit<CreateCustomerProfileData, "id">
): Promise<CustomerProfile> {

    const exisstingCustomer =
        await CustomerRepository.findByUserId(data.user_id);

    if (exisstingCustomer) {
        throw new Error("Customer Profile Already Exists");
    }

    const id = randomUUID();

    await CustomerRepository.create({
        id,
        ...data,
    });

    const customer = await CustomerRepository.findById(id);

    if (!customer) {
        throw new Error("Failed To Create Customer Profile");
    }

    return customer;
}
export async function updateCustomer(id: string, data: UpdateCustomerProfileData)
    : Promise<CustomerProfile>{
    const exsistingCustomer = await CustomerRepository.findById(id);
    if (!exsistingCustomer) {
        throw new Error("Customer Not fund")
    }

    const update = await CustomerRepository.update(id, data);

    if (!update) {
        throw new Error("Customer Profile Was Not Updated");
    }

    const profile = await CustomerRepository.findById(id);

    if (!profile) {
        throw new Error("Customer Profile Not Found After Update");
    }

    return profile;
}
    
export async function deleteCustomer(id: string): Promise<void>{
    const exsistingCustomer = await CustomerRepository.findById(id);

    if (!exsistingCustomer) {
        throw new Error("Customer Not Found")
    }

    await CustomerRepository.deleteProfile(id)
}


    

import { randomUUID } from "crypto";
import * as CountryRepository from "./country.repository";

import type {
    CreateCountryData,
    UpdateCountryData,
    Country,
} from "./country.repository"

export async function getAllCountries(): Promise<Country[]> {
    return await CountryRepository.findAll()
    
}

export async function getCountryById(id: string): Promise<Country>{
    const Country = await CountryRepository.findById(id);

    if (!Country) {
        throw new Error("Country Not Fund");

    }
    return Country
}


export async function CreateCountry(data: Omit<CreateCountryData, "id">): Promise<Country> {
    const id = randomUUID();

    await CountryRepository.create({
        id,
        ...data,
    });

    const country = await CountryRepository.findById(id);
    if (!country) {
        throw new Error("failed to create country")
    }
    return country;
    
}

export async function updateCountry(id: string, data: UpdateCountryData)
    :Promise<Country> {
    const existingCountry = await CountryRepository.findById(id);

    if(!existingCountry) {
        throw new Error("Country Not found");
    }

    const update = await CountryRepository.update(id, data);
    if (!update) {
        throw new Error("Country was not Update");
    }
      const country = await CountryRepository.findById(id);

  if (!country) {
    throw new Error("Country not found after update");
  }

  return country;
}

export async function deleteCountry(id: string): Promise<void>{
    const existingCuntry = await CountryRepository.findById(id);
    if (!existingCuntry) {
        throw new Error("COuntry Not Found");
    }
    await CountryRepository.deleteCountry(id)
}
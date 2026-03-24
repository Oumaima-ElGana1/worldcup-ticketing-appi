import { City } from "@domain/entities/City"
import { countries } from "./countries"
export const cities = [
    new City(countries[0], "Boston"), //USA
    new City(countries[1], "Guadalajara"), //Mexique
    new City(countries[2], "Vancouver") //Canada
]
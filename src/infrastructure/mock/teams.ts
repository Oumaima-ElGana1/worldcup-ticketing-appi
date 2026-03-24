import {Team} from "@domain/entities/Team";
import { Country } from "@domain/entities/Country";
export const teams = [
    new Team("Maroc", new Country("Maroc", "MAR"), "MAR"),
    new Team("Sénégal", new Country("Sénégal", "SEN"), "SEN"),
    new Team("Brésil", new Country("Brésil", "BRA"), "BRA"),
    new Team("Equateur", new Country("Equateur", "ECU"), "ECU"),
    new Team("Japon", new Country("Japon", "JPN"), "JPN"),
    new Team("France", new Country("France", "FRA"), "FRA")
]
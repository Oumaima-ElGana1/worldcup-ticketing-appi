import { Country } from "./Country";
export class City {
    constructor(
        public country : Country,
        public name : string
    ) {
        if (name.length===0){
            throw new Error("le nom ne peut pas être vide");
        } 
    }
}
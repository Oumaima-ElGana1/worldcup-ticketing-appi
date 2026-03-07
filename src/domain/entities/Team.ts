import {Country} from "./Country"
export class Team{
    constructor(
        public name : string,
        public country : Country,
        public fifaCode : string
    ){
        if (name.length===0){
            throw new Error("le nom ne peut pas être vide ! ");
        }
        if (fifaCode.length !== 3){
            throw new Error("Le code FIFA doit faire exactement 3 caractères.")
        }
    }
}
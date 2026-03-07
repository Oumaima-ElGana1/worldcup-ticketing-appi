import { FifaCode } from "./FifaCode";
export class Team{
    constructor(
        public name : string,
        public code : FifaCode
    ){
        if (name.length===0){
            throw new Error("le nom ne peut pas être vide ! ");
        }
        if (FifaCode.length !== 3){
            throw new Error("Le code FIFA doit faire exactement 3 caractères.")
        }
    }
}
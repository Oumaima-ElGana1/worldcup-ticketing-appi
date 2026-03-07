import { City } from "./City";
export class Stadium{
    constructor(
        public name : string,
        public city : City,
        public capacity : number
    ) {
        if (name.length===0){
            throw new Error("Le nom ne peut pas être vide !");
        }
        if (capacity<=0){
            throw new Error("Veuillez entrer une capacité pour ce stade.");
        }
    }
}
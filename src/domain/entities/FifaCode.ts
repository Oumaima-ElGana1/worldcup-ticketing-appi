export class FifaCode{
    constructor(
        public value : string
    ) {
        if (value.length>3){
            throw new Error("Le code ne peut pas avoir plus de 3 caractères.")
        }
    }
}
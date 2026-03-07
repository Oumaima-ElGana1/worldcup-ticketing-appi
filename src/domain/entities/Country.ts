export class Country {
    constructor(
        public name : string,
        public code : string
    ) {
        if (name.length===0){
            throw new Error("le nom ne peut pas être vide !");
        }
        if (code.length>3){
            throw new Error("Veuillez entrer un code de 3 caractères (maximum)");
        }
    }
}

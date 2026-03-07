import { City } from "./City";
export class Stadium{
    constructor(
        public name : string,
        public city : City,
        public capacity : number
    ) {
        
    }
}
import { Team } from "./Team";
import { Stadium } from "./Stadium";
import { MatchStatus } from "./MatchStatus";
import { MatchStage } from "./MatchStage";
export class Match{
    constructor(
        public id : number,
        public homeTeam : Team,
        public awayTeam : Team,
        public homeScore : number = 0,
        public awayScore : number = 0,
        public homeScoreExtraTime : number | null = null,
        public awayScoreExtraTime : number | null = null,
        public homeScoreShootOut : number | null = null,
        public awayScoreShootOut : number | null = null,
        public stadium : Stadium,
        public status : MatchStatus,
        public stage : MatchStage,
        public date : Date
    ){
        if (id<0){
            throw new Error("l'ID du math ne peut pas être négatif.");
        }
        if(!homeTeam||!awayTeam){
            throw new Error("Les deux équipes doivent être définies pour un match.")
        }
        if (homeTeam.name===awayTeam.name){
            throw new Error("Veuillez sélectionner 2 équipes différentes");
        }
        if (homeScore<0 || awayScore<0){
            throw new Error("Les scores ne peuvent pas être négatifs.");
        }
    }
    isDraw(): boolean{
        return this.homeScore===this.awayScore;
    }
    winner() : Team | null{
        if(this.homeScore>this.awayScore) return this.homeTeam;
        if(this.awayScore>this.homeScore) return this.awayTeam;
        return null;
    }
}



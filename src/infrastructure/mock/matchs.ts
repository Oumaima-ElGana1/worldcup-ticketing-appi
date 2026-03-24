import {Match} from "@domain/entities/Match";
import { teams } from "./teams";
import { stadiums } from "./stadiums";
import { MatchStage } from "@domain/entities/MatchStage";
import { MatchStatus } from "@domain/entities/MatchStatus";

export const matchs = [
    new Match(1, teams[0], teams[2], 0, 0, null, null, null, null, stadiums[0], MatchStatus.scheduled, MatchStage.group, new Date("2026-06-11")),
    new Match(2, teams[1], teams[5], 0, 0, null, null, null, null, stadiums[1], MatchStatus.scheduled, MatchStage.group, new Date("2026-06-12")),
    new Match(3, teams[3], teams[4], 0, 0, null, null, null, null, stadiums[2], MatchStatus.scheduled, MatchStage.group, new Date("2026-06-13"))
]
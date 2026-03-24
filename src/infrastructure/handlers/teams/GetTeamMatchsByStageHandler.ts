import { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { matchs } from "@mock/matchs";
import { teams } from "@mock/teams";

export class GetTeamMatchsByStageHandler {
  async handle(c: Context) {
    const fifaCode = c.req.param('fifaCode') || '';
    const stage = c.req.param('stage') || '';

    if (!/^[A-Z]{3}$/.test(fifaCode)) {
      throw new HTTPException(400, { message: "Invalid FIFA code format. Expected 3 uppercase letters." });
    }

    const validStages = [
      "group", "round_of_32", "round_of_16", 
      "quarter_finals", "semi_finals", "third_place", "final"
    ]; 

    if (!validStages.includes(stage)) {
      throw new HTTPException(400, { 
        message: `Invalid stage: '${stage}'. Valid values: ${validStages.join(', ')}` 
      });
    }

    const teamExists = teams.some(t => t.fifaCode === fifaCode);
    if (!teamExists) {
      throw new HTTPException(404, { message: `Team with FIFA code ${fifaCode} not found` });
    }

    const filteredMatchs = matchs.filter(m => 
      (m.homeTeam.fifaCode === fifaCode || m.awayTeam.fifaCode === fifaCode) &&
      m.stage === stage
    );

    return c.json({
      success: true,
      data: filteredMatchs
    });
  }
}
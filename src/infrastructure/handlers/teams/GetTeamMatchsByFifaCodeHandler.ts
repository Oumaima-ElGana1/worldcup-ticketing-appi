import { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { matchs } from "@mock/matchs";

export class GetTeamMatchsByFifaCodeHandler {
  async handle(c: Context) {
    const fifaCode = c.req.param('fifaCode') || '';

    if (!/^[A-Z]{3}$/.test(fifaCode)) {
      throw new HTTPException(400, { 
        message: "Invalid FIFA code format. Expected 3 uppercase letters (e.g., FRA)." 
      });
    }

    const filteredMatchs = matchs.filter(m => 
      m.homeTeam.fifaCode === fifaCode || m.awayTeam.fifaCode === fifaCode
    );

    return c.json({
      success: true,
      data: filteredMatchs
    });
  }
}
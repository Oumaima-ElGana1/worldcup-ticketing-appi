import { Context } from "hono";
import { matchs } from "@mock/matchs";

export class GetTeamMatchsHandler {
  async handle(c: Context) {
    const fifaCode = c.req.param('fifaCode') || '';

    const teamMatchs = matchs.filter(m => 
      m.homeTeam.fifaCode === fifaCode || m.awayTeam.fifaCode === fifaCode
    );

    return c.json({
      success: true,
      message: `Matchs for team ${fifaCode}`,
      data: teamMatchs
    });
  }
}
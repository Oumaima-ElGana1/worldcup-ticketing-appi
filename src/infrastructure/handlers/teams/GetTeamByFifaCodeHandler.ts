import { Context } from "hono";
import { HTTPException } from "hono/http-exception";  
import { teams } from "@mock/teams";

export class GetTeamByFifaCodeHandler {
  async handle(c: Context) {
    const fifaCode = c.req.param('fifaCode') || '';

    if (!/^[A-Z]{3}$/.test(fifaCode)) {
      throw new HTTPException(400, { message: "Invalid FIFA code format. Expected 3 uppercase letters." });
    }

    const team = teams.find(t => t.fifaCode === fifaCode);

    if (!team) {
      throw new HTTPException(404, { message: `Team with FIFA code ${fifaCode} not found` });
    }

    return c.json({ success: true, data: team });
  }
}
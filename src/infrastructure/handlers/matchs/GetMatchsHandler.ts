import { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { matchs } from "@mock/matchs";

export class GetMatchsHandler {
  async handle(c: Context) {
    const teamCode = c.req.query('team[code]')?.toUpperCase();
    const dateQuery = c.req.query('date'); // Format attendu: YYYY-MM-DD

    let filteredMatchs = [...matchs];

    if (teamCode) {
      if (!/^[A-Z]{3}$/.test(teamCode)) {
        throw new HTTPException(400, { message: "Invalid FIFA code format" });
      }
      filteredMatchs = filteredMatchs.filter(m => 
        m.homeTeam.fifaCode === teamCode || m.awayTeam.fifaCode === teamCode
      );
    }

    if (dateQuery) {
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (!dateRegex.test(dateQuery)) {
        throw new HTTPException(400, { 
          message: "Invalid date format. Expected YYYY-MM-DD (e.g., 2026-06-15)." 
        });
      }

      filteredMatchs = filteredMatchs.filter(match => {
        const matchDateString = match.date.toISOString().split("T")[0];
        return matchDateString === dateQuery;
      });
    }

    return c.json({
      success: true,
      data: filteredMatchs
    });
  }
}
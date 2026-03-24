import { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { matchs } from "@mock/matchs";
import { stadiums } from "@mock/stadiums";

export class GetStadiumMatchsHandler {
  async handle(c: Context) {
    const stadiumName = c.req.param('name')?.toLowerCase() || '';

    const stadium = stadiums.find(s => s.name.toLowerCase() === stadiumName);

    if (!stadium) {
      throw new HTTPException(404, { 
        message: `Stadium '${c.req.param('name')}' not found` 
      });
    }

    const filteredMatchs = matchs.filter(m => 
      m.stadium.name.toLowerCase() === stadiumName
    );

    return c.json({
      success: true,
      data: filteredMatchs
    });
  }
}
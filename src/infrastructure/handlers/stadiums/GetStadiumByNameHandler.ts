import { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { stadiums } from "@mock/stadiums";

export class GetStadiumByNameHandler {
  async handle(c: Context) {
    const name = c.req.param('name')?.toLowerCase() || '';

    const stadium = stadiums.find(s => s.name.toLowerCase() === name);

    if (!stadium) {
      throw new HTTPException(404, { 
        message: `Stadium '${c.req.param('name')}' not found` 
      });
    }

    return c.json({
      success: true,
      data: stadium
    });
  }
}
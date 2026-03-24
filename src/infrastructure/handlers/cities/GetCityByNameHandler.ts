import { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { cities } from "@mock/cities";

export class GetCityByNameHandler {
  async handle(c: Context) {
    const name = c.req.param('name')?.toLowerCase() || '';

    const city = cities.find(v => v.name.toLowerCase() === name);

    if (!city) {
      throw new HTTPException(404, { 
        message: `City '${c.req.param('name')}' not found` 
      });
    }

    return c.json({
      success: true,
      data: city
    });
  }
}
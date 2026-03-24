import { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { matchs } from "@mock/matchs";
import { cities } from "@mock/cities";

export class GetCityMatchsHandler {
  async handle(c: Context) {
    const cityName = c.req.param('name')?.toLowerCase() || '';

    const city = cities.find(v => v.name.toLowerCase() === cityName);

    if (!city) {
      throw new HTTPException(404, { 
        message: `City '${c.req.param('name')}' not found` 
      });
    }

    const filteredMatchs = matchs.filter(m => 
      m.stadium.city.name.toLowerCase() === cityName
    );

    return c.json({
      success: true,
      data: filteredMatchs
    });
  }
}
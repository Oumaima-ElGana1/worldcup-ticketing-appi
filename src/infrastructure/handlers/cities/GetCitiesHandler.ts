import { Context } from "hono";
import { cities } from "@mock/cities";

export class GetCitiesHandler {
  async handle(c: Context) {
    const searchName = c.req.query('name')?.toLowerCase(); 

    let filteredCities = [...cities];

    if (searchName) {
      filteredCities = filteredCities.filter(city => 
        city.name.toLowerCase().includes(searchName)
      );
    }

    return c.json({ success: true, data: filteredCities });
  }
}
import { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { countries } from "@mock/countries";
import { cities } from "@mock/cities";

export class GetCountryCitiesHandler {
  async handle(c: Context) {
    const countryCode = c.req.param('code')?.toUpperCase() || '';

    const country = countries.find(n => n.code === countryCode);

    if (!country) {
      throw new HTTPException(404, { 
        message: `Country with code '${countryCode}' not found` 
      });
    }

    const filteredCities = cities.filter(city => city.country.code === countryCode);

    return c.json({
      success: true,
      data: filteredCities
    });
  }
}
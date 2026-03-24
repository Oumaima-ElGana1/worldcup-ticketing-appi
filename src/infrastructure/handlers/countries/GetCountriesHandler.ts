import { Context } from "hono";
import { countries } from "@mock/countries";

export class GetCountriesHandler {
  async handle(c: Context) {
    const searchName = c.req.query('name')?.toLowerCase();

    let filteredCountries = [...countries];

    if (searchName) {
      filteredCountries = filteredCountries.filter(country => 
        country.name.toLowerCase().includes(searchName)
      );
    }

    return c.json({ success: true, data: filteredCountries });
  }
}
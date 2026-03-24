import { Context } from "hono";
import { stadiums } from "@mock/stadiums";

export class GetStadiumsHandler {
  async handle(c: Context) {
    const searchName = c.req.query('name')?.toLowerCase();

    let filteredStadiums = [...stadiums];

    if (searchName) {
      filteredStadiums = filteredStadiums.filter(stadium => 
        stadium.name.toLowerCase().includes(searchName)
      );
    }

    return c.json({ success: true, data: filteredStadiums });
  }
}
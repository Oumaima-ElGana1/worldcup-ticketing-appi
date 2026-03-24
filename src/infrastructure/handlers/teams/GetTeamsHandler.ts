import { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { teams } from "@mock/teams";

export class GetTeamsHandler {
  async handle(c: Context) {
    const sort = c.req.query('sort');
    const searchName = c.req.query('name')?.toLowerCase();
    let result = [...teams];

    if (searchName) {
      result = result.filter(t => t.name.toLowerCase().includes(searchName));
    }

    if (!sort || sort === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === '-name') {
      result.sort((a, b) => b.name.localeCompare(a.name));
    } else {
      throw new HTTPException(400, { message: "Invalid sort parameter. Use 'name' or '-name'." });
    }

    return c.json({ success: true, data: result });
  }
}
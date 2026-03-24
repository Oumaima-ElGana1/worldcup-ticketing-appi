import { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { matchs } from "@mock/matchs";

export class GetMatchsByStatusHandler {
  async handle(c: Context) {
    const status = c.req.param('status');

    const authorizedStatus = ["scheduled", "live", "finished", "cancelled"];

    if (!authorizedStatus.includes(status || '')) {
      throw new HTTPException(400, { 
        message: `Invalid status: '${status}'. Authorized values are: ${authorizedStatus.join(', ')}` 
      });
    }

    const filteredMatchs = matchs.filter(m => m.status === status);

    return c.json({
      success: true,
      data: filteredMatchs
    });
  }
}
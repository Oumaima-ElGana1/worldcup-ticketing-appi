import { Context } from "hono";
import { matchs } from "@mock/matchs";

export class GetMatchByIdHandler {
  async handle(c: Context) {
    const idStr = c.req.param('id') || ''; 
    const id = parseInt(idStr);
    
    const match = matchs.find(m => m.id === id);

    if (!match) {
      return c.json({ 
        success: false, 
        error: `Match ${idStr} does not exist` 
      }, 404);
    }

    return c.json({
      success: true,
      message: `Match ${idStr}`, 
      data: match
    });
  }
}
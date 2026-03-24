import { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { matchs } from "@mock/matchs";
import { MatchStage } from "@domain/entities/MatchStage";

export class GetMatchsByStageHandler {
  async handle(c: Context) {
    const stage = c.req.param('stage') as string;

    const validStages = Object.values(MatchStage) as string[];

    if (!validStages.includes(stage)) {
      throw new HTTPException(400, { 
        message: `Invalid stage: '${stage}'. Allowed stages are: ${validStages.join(', ')}` 
      });
    }

    const filteredMatchs = matchs.filter(m => m.stage === stage);

    return c.json({
      success: true,
      data: filteredMatchs
    });
  }
}
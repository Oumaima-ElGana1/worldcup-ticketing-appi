import { Hono } from "hono";
import { GetStadiumsHandler } from "../handlers/stadiums/GetStadiumsHandler";
import { GetStadiumMatchsHandler } from "../handlers/stadiums/GetStadiumMatchsHandler";

const stadiumsRouter = new Hono();

stadiumsRouter.get("/:name/matchs", (c) => new GetStadiumMatchsHandler().handle(c));
stadiumsRouter.get("/", (c) => new GetStadiumsHandler().handle(c));

export default stadiumsRouter;
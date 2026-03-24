import { Hono } from 'hono';
import { HTTPException } from 'hono/http-exception'; // Import de la classe HTTPException [cite: 6]
import matchsRouter from './routes/matchs';
import teamsRouter from './routes/teams';
import citiesRouter from './routes/cities';
import countriesRouter from './routes/countries';
import stadiumsRouter from './routes/stadium';

export const app = new Hono();

app.onError((err, c) => {
  const status = err instanceof HTTPException ? err.status : 500;
  
  return c.json({
    success: false,
    error: err.message || "An unexpected error occurred"
  }, status);
});

app.notFound((c) => {
  return c.json({
    success: false,
    error: `Page not found: ${c.req.url}`
  }, 404);
});

app.get('/', (c) => {
  return c.json({
    success: true,
    message: process.env.API_NAME || "World Cup API"
  });
});


app.route("/matchs", matchsRouter);
app.route("/teams", teamsRouter);
app.route("/cities", citiesRouter);
app.route("/countries", countriesRouter);
app.route("/stadiums", stadiumsRouter);

export default app;
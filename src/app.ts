import { Hono } from 'hono'
import { matchs } from './mock/matchs' 

export const app = new Hono()

app.get('/', (c) => {
  return c.json({
    success: true,
    message: process.env.API_NAME
  })
})

app.get('/matchs', (c) => {
  return c.json(matchs)
})

app.get('/matchs/:id', (c) => {
  const id = parseInt(c.req.param('id')) 
  const match = matchs.find(m => m.id === id) 

  if (!match) {
    return c.json({ 
      success: false, 
      error: `Match ${id} does not exist` 
    }, 404)
  }

  return c.json(match)
})
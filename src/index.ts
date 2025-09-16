import { Hono } from 'hono'

const app = new Hono()

// Basic GET route
app.get('/', (c) => c.text('Hello Hono!'))

// GET route with parameter
app.get('/user/:id', (c) => {
  const id = c.req.param('id')
  return c.json({ userId: id })
})

// POST route with JSON body
app.post('/api/data', async (c) => {
  const body = await c.req.json()
  return c.json({ received: body }, 201)
})

// Route with query parameters
app.get('/search', (c) => {
  const query = c.req.query('q')
  return c.json({ searchQuery: query || 'No query provided' })
})

// Error handling middleware
app.onError((err, c) => c.json({ error: err.message }, 500))

// Custom Bun server with fallback port
const port = Number(Bun.env.PORT || 8000)

Bun.serve({
  fetch: app.fetch,
  port,
})

console.log(`🚀 Server running on http://localhost:${port}`)

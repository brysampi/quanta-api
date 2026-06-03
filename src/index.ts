import { Hono } from 'hono'
import health from './routes/health'

const app = new Hono()

app.route('/health', health)

app.get('/', (c) => {
  return c.json({
    success: true,
    message: 'API running 🚀'
  })
})

export default app
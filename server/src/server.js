
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { env } from './config/env.js'
import inquiryRoutes from './modules/inquiries/inquiry.routes.js'

const app = express()

app.use(helmet())

app.use(cors({
  origin: env.clientOrigin
}))

app.use(express.json({ limit: '20kb' }))

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'Gadgor Connect API',
    database: false
  })
})

app.use('/api/inquiries', inquiryRoutes)

app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(500).json({
    message: 'Something went wrong. Please try again.'
  })
})

// Local development server
if (process.env.NODE_ENV !== 'production') {
  app.listen(env.port, () => {
    console.log(`Gadgor Connect API running on port ${env.port}`)
  })
}

// Vercel serverless export
export default app

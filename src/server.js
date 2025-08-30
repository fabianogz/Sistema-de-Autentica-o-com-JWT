import express from 'express'
import env from './config/env.js'
import authRoutes from './routes/auth.js'
import protectedRoutes from './routes/protected.js'

const app = express()
app.use(express.json())
app.use('/auth', authRoutes)
app.use('/protected', protectedRoutes)
app.listen(env.port)

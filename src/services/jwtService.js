import jwt from 'jsonwebtoken'
import env from '../config/env.js'

export function generateToken(payload) {
  return jwt.sign(payload, env.jwtSecret, { expiresIn: '15m' })
}

export function generateRefreshToken(payload) {
  return jwt.sign(payload, env.jwtRefreshSecret, { expiresIn: '7d' })
}

export function verifyToken(token) {
  return jwt.verify(token, env.jwtSecret)
}

export function verifyRefreshToken(token) {
  return jwt.verify(token, env.jwtRefreshSecret)
}

import userModel from '../models/user.js'
import { generateToken, generateRefreshToken, verifyRefreshToken } from '../services/jwtService.js'

const refreshTokens = []

export async function register(req, res) {
  const { username, password } = req.body
  if (!username || !password) return res.status(400).end()
  const exists = await userModel.findByUsername(username)
  if (exists) return res.status(409).end()
  const user = await userModel.create({ username, password })
  res.status(201).json(user)
}

export async function login(req, res) {
  const { username, password } = req.body
  const user = await userModel.findByUsername(username)
  if (!user) return res.status(401).end()
  const valid = await userModel.validatePassword(user, password)
  if (!valid) return res.status(401).end()
  const accessToken = generateToken({ id: user.id, username: user.username })
  const refreshToken = generateRefreshToken({ id: user.id, username: user.username })
  refreshTokens.push(refreshToken)
  res.json({ accessToken, refreshToken })
}

export function refresh(req, res) {
  const { refreshToken } = req.body
  if (!refreshToken || !refreshTokens.includes(refreshToken)) return res.status(401).end()
  try {
    const payload = verifyRefreshToken(refreshToken)
    const accessToken = generateToken({ id: payload.id, username: payload.username })
    res.json({ accessToken })
  } catch {
    res.status(401).end()
  }
}

export function logout(req, res) {
  const { refreshToken } = req.body
  const idx = refreshTokens.indexOf(refreshToken)
  if (idx > -1) refreshTokens.splice(idx, 1)
  res.status(204).end()
}

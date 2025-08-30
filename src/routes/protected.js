import { Router } from 'express'
import auth from '../middlewares/auth.js'

const router = Router()

router.get('/', auth, (req, res) => {
  res.json({ message: 'Protected content', user: req.user })
})

export default router

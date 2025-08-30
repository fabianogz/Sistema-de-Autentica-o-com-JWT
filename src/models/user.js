import bcrypt from 'bcryptjs'

const users = []

export default {
  async create({ username, password }) {
    const hash = await bcrypt.hash(password, 10)
    const user = { id: Date.now().toString(), username, password: hash }
    users.push(user)
    return { id: user.id, username: user.username }
  },
  async findByUsername(username) {
    return users.find(u => u.username === username)
  },
  async validatePassword(user, password) {
    return bcrypt.compare(password, user.password)
  },
  async findById(id) {
    return users.find(u => u.id === id)
  }
}

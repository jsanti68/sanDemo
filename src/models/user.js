const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

// In-memory store — swap for a real DB adapter as needed
const users = [];

class User {
  constructor({ name, email, password, role = 'user' }) {
    this.id = uuidv4();
    this.name = name;
    this.email = email;
    this.password = password;
    this.role = role;
    this.createdAt = new Date().toISOString();
  }

  static async create({ name, email, password, role }) {
    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashed, role });
    users.push(user);
    return user.toPublic();
  }

  static findAll() {
    return users.map((u) => u.toPublic());
  }

  static findById(id) {
    return users.find((u) => u.id === id) || null;
  }

  static findByEmail(email) {
    return users.find((u) => u.email === email) || null;
  }

  static update(id, fields) {
    const user = users.find((u) => u.id === id);
    if (!user) return null;
    const allowed = ['name', 'email', 'role'];
    allowed.forEach((k) => { if (fields[k] !== undefined) user[k] = fields[k]; });
    return user.toPublic();
  }

  static delete(id) {
    const idx = users.findIndex((u) => u.id === id);
    if (idx === -1) return false;
    users.splice(idx, 1);
    return true;
  }

  async verifyPassword(plain) {
    return bcrypt.compare(plain, this.password);
  }

  toPublic() {
    const { password, ...pub } = this;
    return pub;
  }
}

module.exports = User;

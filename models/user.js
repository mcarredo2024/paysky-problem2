// Simple in-memory storage for users
const users = [];
let userIdCounter = 1;

class User {
  constructor({ name, email }) {
    this.id = userIdCounter++;
    this.name = name;
    this.email = email;
  }

  static create(data) {
    const user = new User(data);
    users.push(user);
    return user;
  }

  static findAll() {
    return users;
  }

  static findById(id) {
    return users.find(u => u.id === Number(id));
  }

  static update(id, data) {
    const user = User.findById(id);
    if (!user) return null;
    Object.assign(user, data);
    return user;
  }

  static delete(id) {
    const index = users.findIndex(u => u.id === Number(id));
    if (index === -1) return false;
    users.splice(index, 1);
    return true;
  }
}

module.exports = User;

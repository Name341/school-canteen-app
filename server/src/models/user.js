const pool = require('../config/db');
const bcrypt = require('bcrypt');

class User {
  static async create({ username, password, role, allergies = '', preferences = '' }) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const query = `
      INSERT INTO users (username, password, role, allergies, preferences)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id, username, role, allergies, preferences
    `;
    const values = [username, hashedPassword, role, allergies, preferences];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async findByUsername(username) {
    const query = 'SELECT * FROM users WHERE username = $1';
    const result = await pool.query(query, [username]);
    return result.rows[0];
  }

  static async findById(id) {
    const query = 'SELECT * FROM users WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  static async updatePreferences(id, allergies, preferences) {
    const query = `
      UPDATE users
      SET allergies = $1, preferences = $2
      WHERE id = $3
      RETURNING id, username, role, allergies, preferences
    `;
    const values = [allergies, preferences, id];
    const result = await pool.query(query, values);
    return result.rows[0];
  }
}

module.exports = User;
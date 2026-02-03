const pool = require('../config/db');

class Meal {
  static async create({ name, type, date, ingredients, price }) {
    const query = `
      INSERT INTO meals (name, type, date, ingredients, price)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;
    const values = [name, type, date, ingredients, price];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async getMenu(date) {
    const query = `
      SELECT * FROM meals
      WHERE date = $1
      ORDER BY type
    `;
    const result = await pool.query(query, [date]);
    return result.rows;
  }

  static async getById(id) {
    const query = 'SELECT * FROM meals WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }
}

module.exports = Meal;
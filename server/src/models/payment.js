const pool = require('../config/db');

class Payment {
  static async create({ userId, amount, type, startDate, endDate }) {
    const query = `
      INSERT INTO payments (user_id, amount, type, start_date, end_date)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;
    const values = [userId, amount, type, startDate, endDate];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async getUserPayments(userId) {
    const query = `
      SELECT * FROM payments
      WHERE user_id = $1
      ORDER BY created_at DESC
    `;
    const result = await pool.query(query, [userId]);
    return result.rows;
  }

  static async createMealRecord({ userId, mealId, date }) {
    const query = `
      INSERT INTO meal_records (user_id, meal_id, date)
      VALUES ($1, $2, $3)
      RETURNING *
    `;
    const values = [userId, mealId, date];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async getMealRecords(userId, date) {
    const query = `
      SELECT mr.*, m.name as meal_name, m.type as meal_type
      FROM meal_records mr
      JOIN meals m ON mr.meal_id = m.id
      WHERE mr.user_id = $1 AND mr.date = $2
    `;
    const values = [userId, date];
    const result = await pool.query(query, values);
    return result.rows;
  }
}

module.exports = Payment;
const pool = require('../config/db');

class Inventory {
  static async createItem({ name, quantity, unit, threshold }) {
    const query = `
      INSERT INTO inventory (name, quantity, unit, threshold)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
    const values = [name, quantity, unit, threshold];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async getItems() {
    const query = 'SELECT * FROM inventory ORDER BY name';
    const result = await pool.query(query);
    return result.rows;
  }

  static async updateItem(id, quantity) {
    const query = `
      UPDATE inventory
      SET quantity = $1
      WHERE id = $2
      RETURNING *
    `;
    const values = [quantity, id];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async createPurchaseRequest({ itemId, quantity, reason }) {
    const query = `
      INSERT INTO purchase_requests (item_id, quantity, reason, status)
      VALUES ($1, $2, $3, 'pending')
      RETURNING *
    `;
    const values = [itemId, quantity, reason];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async getPurchaseRequests() {
    const query = `
      SELECT pr.*, i.name as item_name
      FROM purchase_requests pr
      JOIN inventory i ON pr.item_id = i.id
      ORDER BY pr.created_at DESC
    `;
    const result = await pool.query(query);
    return result.rows;
  }

  static async updatePurchaseRequestStatus(id, status) {
    const query = `
      UPDATE purchase_requests
      SET status = $1
      WHERE id = $2
      RETURNING *
    `;
    const values = [status, id];
    const result = await pool.query(query, values);
    return result.rows[0];
  }
}

module.exports = Inventory;
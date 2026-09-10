const { pool } = require("../models/db");

const getAllProducts = (req, res) => {
  const sql = `
    SELECT DISTINCT ON (product_name)
      product_id,
      product_name,
      description,
      image_url,
      price
    FROM skin_product
    ORDER BY product_name, product_id ASC
  `;
  pool
    .query(sql)
    .then(({ rows }) => {
      res.status(200).json({
        success: true,
        product: rows,
      });
    })


    .catch((err) => {
      res.status(500).json({
        success: false,
        message: "Server Error",
        error: err.message,
      });
    });
};

const getProductById = (req, res) => {
  const { product_id } = req.params;
  const sql = `SELECT * FROM skin_product WHERE product_id=$1 LIMIT 1`;
  pool
    .query(sql, [product_id])
    .then(({ rows }) => {
      if (rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: "product not found",
        });
      }
      return res.status(200).json({
        success: true,
        product: rows[0],
      });
    })
    .catch((err) => {
      res.status(500).json({
        success: false,
        message: "Server Error",
        error: err.message,
      });
    });
};

const createNewProduct = (req, res) => {
  const { product_name, description, image_url, price } = req.body;
  if (!product_name || price == null) {
    return res.status(400).json({
      success: false,
      message: "product_name and price are required",
    });
  }

  const sql = `
INSERT INTO skin_product (product_name, description, image_url, price)
VALUES ($1,$2,$3,$4)
RETURNING *
`;
  pool
    .query(sql, [product_name, description || null, image_url || null, price])
    .then(({ rows }) => {
      res.status(201).json({
        success: true,
        product: rows[0],
      });
    })
    .catch((err) => {
      res.status(500).json({
        success: false,
        message: "Server Error",
        error: err.message,
      });
    });
};

module.exports = { getAllProducts, getProductById, createNewProduct };

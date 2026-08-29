const { pool } = require("../models/db");

const getAllProducts = (req, res) => {
  const sql = `
SELECT * FROM skinProduct ORDER BY price ASC

`;
  pool
    .query(sql)
    .then(({ rows }) => {
      if (rows.length == 0) {
        return res.status(404).json({
          success: false,
          message: "NO product found",
        });
      }
      return res.status(200).json({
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


const createNewProduct=(req,res)=>{
    
}

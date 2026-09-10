const { pool } = require("../models/db");

const getAllServices = (req, res) => {
  const sql = `
SELECT DISTINCT ON (s.services_name)
s.services_id,
s.services_name,
s.description,
s.price,
s.image_url,
s.video_url
FROM services s 
ORDER BY s.services_name, s.services_id ASC
`;

  pool
    .query(sql)
    .then(({ rows }) => {
      res.status(200).json({
        success: true,
        services: rows,
      });
    })
    .catch((err) => {
      console.log(err.message);
      res.status(500).json({
        success: false,
        message: "server error",
        err: err.message,
      });
    });
};

const getServiceById = (req, res) => {
  const { services_id } = req.params;

  if (!services_id) {
    return res.status(400).json({
      success: false,
      message: "id is required",
    });
  }

  const sql = `
 SELECT 
 s.services_id,
s.services_name,
s.description,
s.price,
s.image_url,
s.video_url
FROM services s 
WHERE s.services_id=$1
LIMIT 1
 
 `;
  pool
    .query(sql, [services_id])
    .then(({ rows }) => {
      if (rows.length == 0) {
        return res.status(404).json({
          success: false,
          message: "service is not found",
        });
      }
      return res.status(200).json({
        success: true,
        services: rows[0],
      });
    })

    .catch((err) => {
      console.log(err.message);

      res.status(500).json({
        success: false,
        message: "server error",
      });
    });
};

const updateService = (req, res) => {
  const { services_id } = req.params;
  const { services_name, price, image_url, video_url, description } = req.body;

  const sql = `
UPDATE services
SET
services_name = COALESCE($1,services_name),
price = COALESCE($2,price),
image_url = COALESCE($3,image_url),
video_url = COALESCE($4,video_url),
description = COALESCE($5,description)
WHERE services_id=$6 

RETURNING *
`;
  pool
    .query(sql, [
      services_name,
      price,
      image_url,
      video_url,
      description,
      services_id,
    ])
    .then((result) => {
      if (result.rows.length == 0) {
        return res.status(404).json({
          success: false,
          message: "service not found",
        });
      }
      return res.status(200).json({
        success: true,
        services: result.rows[0],
      });
    })

    .catch((err) => {
      res.status(500).json({
        success: false,
        message: "server error",
        err: err.message,
      });
    });
};

const createNewService = (req, res) => {
  const { services_name, description, price, image_url, video_url } = req.body;

  if (!services_name || price == null) {
    return res.status(400).json({
      success: false,
      message: "services_name and price are required",
    });
  }

  const sql = `
    INSERT INTO services (services_name, description, price, image_url, video_url)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *
  `;

  pool
    .query(sql, [
      services_name,
      description || null,
      price,
      image_url || "/images/facial-treatment.jpg",
      video_url || null,
    ])
    .then(({ rows }) => {
      res.status(201).json({
        success: true,
        message: "Service created successfully",
        service: rows[0],
      });
    })
    .catch((err) => {
      console.error(err.message);
      res.status(500).json({
        success: false,
        message: "server error",
        error: err.message,
      });
    });
};

module.exports = {
  getAllServices,
  getServiceById,
  updateService,
  createNewService,
};


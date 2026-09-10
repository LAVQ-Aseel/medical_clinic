const { pool } = require("../models/db");

const getAllVideos = (req, res) => {
  const sql = `
    SELECT 
      id,
      title,
      subtitle,
      description,
      category,
      duration,
      thumbnail,
      video_url AS "videoUrl",
      featured
    FROM video_clip
    ORDER BY id ASC
  `;

  pool
    .query(sql)
    .then(({ rows }) => {
      res.status(200).json({
        success: true,
        videos: rows,
      });
    })
    .catch((err) => {
      console.error("Error fetching videos:", err.message);
      res.status(500).json({
        success: false,
        message: "Server error",
        error: err.message,
      });
    });
};

const createNewVideo = (req, res) => {
  const {
    title,
    subtitle,
    description,
    category,
    duration,
    thumbnail,
    videoUrl,
    featured,
  } = req.body;

  if (!title || !videoUrl) {
    return res.status(400).json({
      success: false,
      message: "title and videoUrl are required",
    });
  }

  const sql = `
    INSERT INTO video_clip (title, subtitle, description, category, duration, thumbnail, video_url, featured)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING id, title, subtitle, description, category, duration, thumbnail, video_url AS "videoUrl", featured
  `;

  const values = [
    title,
    subtitle || null,
    description || null,
    category || "علاجات البشرة",
    duration || "2:00",
    thumbnail || "/images/consultation.jpg",
    videoUrl,
    Boolean(featured),
  ];

  pool
    .query(sql, values)
    .then(({ rows }) => {
      res.status(201).json({
        success: true,
        message: "Video clip created successfully",
        video: rows[0],
      });
    })
    .catch((err) => {
      console.error("Error creating video:", err.message);
      res.status(500).json({
        success: false,
        message: "Server error",
        error: err.message,
      });
    });
};

module.exports = { getAllVideos, createNewVideo };

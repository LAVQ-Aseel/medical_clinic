const express = require("express");
const {
  getAllProducts,
  getProductById,
  createNewProduct,
} = require("../controller/skinProduct");
const authentication = require("../middleWare/authentication");
const authorization = require("../middleWare/authorization");

const productRoute = express.Router();

productRoute.get("/getAllProducts", getAllProducts);
productRoute.get("/getProduct/:product_id", getProductById);
productRoute.post(
  "/newProduct",
  authentication,
  authorization("create"),
  createNewProduct
);

module.exports = productRoute;

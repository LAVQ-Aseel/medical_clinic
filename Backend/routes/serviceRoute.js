const express = require("express");
const {
  getAllServices,
  getServiceById,
  updateService,
  createNewService,
} = require("../controller/serviceConroller");

const servicesRoute = express.Router();

servicesRoute.get("/getAllServices", getAllServices);
servicesRoute.get("/getServices/:services_id", getServiceById);
servicesRoute.post("/newService", createNewService);
servicesRoute.put("/updateServices/:services_id", updateService);


module.exports = servicesRoute;

const creatorsRoutes = require("../routes/creators");
const userRoutes = require("../routes/users");
const express = require("express");


function apiRoutes(app) {
  const router = express.Router();
  app.use("/creativa/api/v1", router);
  router.use("/creators", creatorsRoutes);
  router.use("/users", userRoutes);
}

module.exports = apiRoutes;

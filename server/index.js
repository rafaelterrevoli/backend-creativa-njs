const creatorsRoutes = require("../routes/creators");
const eventsRoutes = require("../routes/events");
const userRoutes = require("../routes/users");
const artworksRoutes = require("../routes/artworks");
const chaptersRoutes = require("../routes/chapters");
const commentsRoutes = require("../routes/comments");
const reactionsRoutes = require("../routes/reactions");
const reportsRoutes = require("../routes/reports");
const express = require("express");


function apiRoutes(app) {
  const router = express.Router();
  app.use("/creativa/api/v1", router);
  router.use("/creators", creatorsRoutes);
  router.use("/users", userRoutes);
  router.use("/events", eventsRoutes);
  router.use("/artworks", artworksRoutes);
  router.use("/chapters", chaptersRoutes);
  router.use("/comments", commentsRoutes);
  router.use("/reactions", reactionsRoutes);
  router.use("/reports", reportsRoutes);
}

module.exports = apiRoutes;

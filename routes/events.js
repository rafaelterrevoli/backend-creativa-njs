const express = require("express");
const eventsServices = require("../services/events.services");
const validatorHandler = require("../middleware/validator.handler");
const validateJWT = require("../middleware/auth.handler");
const { schemaEventsCreate, schemaEventsUpdate } = require("../schemas/events.schema");
const { schemaUserId } = require("../schemas/user.schema");

const router = express.Router();
  
router.get(
  "/:userId",
  validateJWT,
  validatorHandler(schemaUserId, "params"),
  async (req, res) => {
    const getAllEvent = await eventsServices.getAllEvent(req, res);
    return getAllEvent;
  }
);
    
router.post(
  "/",
  validateJWT,
  validatorHandler(schemaEventsCreate, "body"),
  async (req, res) => {
    const createNewEvent = await eventsServices.createNewEvent(req, res);
    return createNewEvent;
  }
);

router.put(
  "/:userId",
  validateJWT,
  validatorHandler(schemaUserId, "params"),
  validatorHandler(schemaEventsUpdate, "body"),
  async (req, res) => {
    const updateEvent = await eventsServices.updateEvent(req, res);
    return updateEvent;
  }
);

module.exports = router;

const express = require("express");
const creatorsServices = require("../services/creators.services");
const validatorHandler = require("../middleware/validator.handler");
const validateJWT = require("../middleware/auth.handler");
const {
  schemaCreatorsCreate,
  schemaCreatorsId,
  schemaCreatorsUpdate,
  schemaCreatorsHeader
} = require("../schemas/creators.schema");
const { schemaUserId } = require("../schemas/user.schema");

const router = express.Router();

router.get(
  "/:userId",
  validateJWT,
  validatorHandler(schemaUserId, "params"),
  async (req, res) => {
    const getOneCreator = await creatorsServices.getOneCreator(req, res);
    return getOneCreator;
  }
);
    
router.post(
  "/",
  validateJWT,
  validatorHandler(schemaCreatorsCreate, "body"),
  async (req, res) => {
    const createNewCreator = await creatorsServices.createNewCreator(req, res);
    return createNewCreator;
  }
);

router.put(
  "/:userId",
  validateJWT,
  validatorHandler(schemaUserId, "params"),
  validatorHandler(schemaCreatorsUpdate, "body"),
  async (req, res) => {
    const updateCreator = await creatorsServices.updateCreator(req, res);
    return updateCreator;
  }
);

module.exports = router;

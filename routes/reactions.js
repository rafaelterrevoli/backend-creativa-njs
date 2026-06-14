const express = require("express");
const reactionServices = require("../services/reactions.services");
const validatorHandler = require("../middleware/validator.handler");
const validateJWT = require("../middleware/auth.handler");
const { schemaCreateReaction, schemaUpdateReaction, schemaReactionId } = require("../schemas/reactions.schema");
const { schemaArtworksId } = require("../schemas/artworks.schema");
const { schemaUserId } = require("../schemas/user.schema");
const router = express.Router();


router.get(
  "/:reactionId",
  validateJWT,
  validatorHandler(schemaReactionId, "params"),
  async (req, res) => {
    const getReaction = await reactionServices.getReaction(req, res);
    return getReaction;
  }
);

router.get(
  "/users/:userId",
  validateJWT,
  validatorHandler(schemaUserId, "params"),
  async (req, res) => {
    const getAllReactionsByUserId = await reactionServices.getAllReactionsByUserId(req, res);
    return getAllReactionsByUserId;
  }
);

router.get(
  "/artworks/:artworkId",
  validateJWT,
  validatorHandler(schemaArtworksId, "params"),
  async (req, res) => {
    const getAllReactionsByArtworkId = await reactionServices.getAllReactionsByArtworkId(req, res);
    return getAllReactionsByArtworkId;
  }
);

router.post(
  "/",
  validateJWT,
  validatorHandler(schemaCreateReaction, "body"),
  async (req, res) => {
    const createNewReaction = await reactionServices.createNewReaction(req, res);
    return createNewReaction;
  }
);

router.put(
  "/:reactionId",
  validateJWT,
  validatorHandler(schemaReactionId, "params"),
  validatorHandler(schemaUpdateReaction, "body"),
  async (req, res) => {
    const updateReaction = await reactionServices.updateReaction(req, res);
    return updateReaction;
  }
);

router.delete(
  "/:reactionId",
  validateJWT,
  validatorHandler(schemaReactionId, "params"),
  async (req, res) => {
    const deleteReaction = await reactionServices.deleteReaction(req, res);
    return deleteReaction;
  }
);

module.exports = router;

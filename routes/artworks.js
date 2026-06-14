const express = require("express");
const artworksServices = require("../services/artworks.services");
const validatorHandler = require("../middleware/validator.handler");
const validateJWT = require("../middleware/auth.handler");
const { schemaCreateArtwork, schemaUpdateArtwork,  schemaArtworksId } = require("../schemas/artworks.schema");
const { schemaCreatorsId } = require("../schemas/creators.schema");

const router = express.Router();

router.get(
  "/creator/:creatorId",
  validateJWT,
  validatorHandler(schemaCreatorsId, "params"),
  //validatorHandler(schemaArtworksHeader, "headers"),
  async (req, res) => {
    const getAllArtWorkByCreator = await artworksServices.getAllArtWorkByCreator(req, res);
    return getAllArtWorkByCreator;
  }
);

router.get(
  "/:artworkId",
  validateJWT,
  validatorHandler(schemaArtworksId, "params"),
  async (req, res) => {
    const getArtworkById = await artworksServices.getArtworkById(req, res);
    return getArtworkById;
  }
);


router.post(
  "/",
  validateJWT,
  validatorHandler(schemaCreateArtwork, "body"),
  async (req, res) => {
    const createNewArtwork = await artworksServices.createNewArtwork(req, res);
    return createNewArtwork;
  }
);

router.put(
  "/:artworkId",
  validateJWT,
  validatorHandler(schemaArtworksId, "params"),
  validatorHandler(schemaUpdateArtwork, "body"),
  async (req, res) => {
    const updateArtwork = await artworksServices.updateArtwork(req, res);
    return updateArtwork;
  }
);

module.exports = router;

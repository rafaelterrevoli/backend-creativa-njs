const express = require("express");
const chaptersServices = require("../services/chapters.services");
const validatorHandler = require("../middleware/validator.handler");
const validateJWT = require("../middleware/auth.handler");
const { schemaCreateChapter, schemaUpdateChapter,  schemaChapterId } = require("../schemas/chapters.schema");
const { schemaArtworksId } = require("../schemas/artworks.schema");
const router = express.Router();

router.get(
  "/artworks/:artworkId",
  validateJWT,
  validatorHandler(schemaArtworksId, "params"),
  async (req, res) => {
    const getAllChaptersByArtwork = await chaptersServices.getAllChaptersByArtwork(req, res);
    return getAllChaptersByArtwork;
  }
);

router.get(
  "/:chapterId",
  validateJWT,
  validatorHandler(schemaChapterId, "params"),
  async (req, res) => {
    const getChapterById = await chaptersServices.getChapterById(req, res);
    return getChapterById;
  }
);


router.post(
  "/",
  validateJWT,
  validatorHandler(schemaCreateChapter, "body"),
  async (req, res) => {
    const createNewChapter = await chaptersServices.createNewChapter(req, res);
    return createNewChapter;
  }
);

router.put(
  "/:chapterId",
  validateJWT,
  validatorHandler(schemaChapterId, "params"),
  validatorHandler(schemaUpdateChapter, "body"),
  async (req, res) => {
    const updateChapter = await chaptersServices.updateChapter(req, res);
    return updateChapter;
  }
);

router.delete(
  "/:chapterId",
  validateJWT,
  validatorHandler(schemaChapterId, "params"),
  async (req, res) => {
    const deleteChapter = await chaptersServices.deleteChapter(req, res);
    return deleteChapter;
  }
);

module.exports = router;

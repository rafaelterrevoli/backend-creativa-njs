const express = require("express");
const commentsServices = require("../services/comments.services");
const validatorHandler = require("../middleware/validator.handler");
const validateJWT = require("../middleware/auth.handler");
const { schemaCreateComment, schemaUpdateComment, schemaCommentId } = require("../schemas/comments.schema");
const { schemaArtworksId } = require("../schemas/artworks.schema");
const { schemaChapterId } = require("../schemas/chapters.schema");
const { schemaUserId } = require("../schemas/user.schema");
const router = express.Router();


router.get(
  "/users/:userId",
  validateJWT,
  validatorHandler(schemaUserId, "params"),
  async (req, res) => {
    const getAllCommentsByUserId = await commentsServices.getAllCommentsByUserId(req, res);
    return getAllCommentsByUserId;
  }
);

router.get(
  "/artworks/:artworkId",
  validateJWT,
  validatorHandler(schemaArtworksId, "params"),
  async (req, res) => {
    const getAllCommentsByArtworkId = await commentsServices.getAllCommentsByArtworkId(req, res);
    return getAllCommentsByArtworkId;
  }
);

router.get(
  "/chapters/:chapterId",
  validateJWT,
  validatorHandler(schemaChapterId, "params"),
  async (req, res) => {
    const getAllCommentsByChapterId = await commentsServices.getAllCommentsByChapterId(req, res);
    return getAllCommentsByChapterId;
  }
);


router.post(
  "/",
  validateJWT,
  validatorHandler(schemaCreateComment, "body"),
  async (req, res) => {
    const createNewComment = await commentsServices.createNewComment(req, res);
    return createNewComment;
  }
);

router.put(
  "/:commentId",
  validateJWT,
  validatorHandler(schemaCommentId, "params"),
  validatorHandler(schemaUpdateComment, "body"),
  async (req, res) => {
    const updateComment = await commentsServices.updateComment(req, res);
    return updateComment;
  }
);


router.put(
  "/report/:commentId",
  validateJWT,
  validatorHandler(schemaCommentId, "params"),
  async (req, res) => {
    const updateCommentReported = await commentsServices.updateCommentReported(req, res);
    return updateCommentReported;
  }
);

router.delete(
  "/:commentId",
  validateJWT,
  validatorHandler(schemaCommentId, "params"),
  async (req, res) => {
    const deleteComment = await commentsServices.deleteComment(req, res);
    return deleteComment;
  }
);

module.exports = router;

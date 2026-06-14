const Joi = require("joi");

const userId = Joi.number().integer().min(0);
const artworkId = Joi.number().integer().min(0);
const chapterId = Joi.number().integer().min(0);
const contents = Joi.string().min(1).max(500);
const createdAt = Joi.date().iso().required() // este es formato de fecha iso 8601, el cliente debe enviar la fecha en este formato, ejemplo: 2023-12-31T23:59:59Z o 2026-05-29T15:30:00
const isReported = Joi.boolean();

const schemaCreateComment = Joi.object({
  userId: userId.required(),
  artworkId: artworkId.required(),
  chapterId: chapterId.required(),
  contents: contents.required(),
  createdAt: createdAt.required(),
});

const schemaUpdateComment = Joi.object({
  userId: userId.required(),
  artworkId: artworkId.required(),
  chapterId: chapterId.required(),
  contents: contents.required(),
  createdAt: createdAt.required(),
  isReported: isReported.required()
});

const schemaCommentId = Joi.object({
  commentId: chapterId.required()
});

module.exports = {
  schemaCreateComment,
  schemaUpdateComment,
  schemaCommentId
};

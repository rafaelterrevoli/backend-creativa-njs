const Joi = require("joi");

const userId = Joi.number().integer().min(0);
const artworkId = Joi.number().integer().min(0);
const reactionType = Joi.string().min(4).max(5).valid("like", "love", "funny");
const reactionDate = Joi.date().iso().required() // este es formato de fecha iso 8601, el cliente debe enviar la fecha en este formato, ejemplo: 2023-12-31T23:59:59Z o 2026-05-29T15:30:00
const reactionId = Joi.number().integer().min(0);

const schemaCreateReaction = Joi.object({
  artworkId: artworkId.required(),
  userId: userId.required(),
  reactionType: reactionType.required(),
  reactionDate: reactionDate.required(),
});

const schemaUpdateReaction = Joi.object({
  artworkId: artworkId.required(),
  userId: userId.required(),
  reactionType: reactionType.required(),
  reactionDate: reactionDate.required()
});

const schemaReactionId = Joi.object({
  reactionId: reactionId.required()
});

module.exports = {
  schemaCreateReaction,
  schemaUpdateReaction,
  schemaReactionId
};

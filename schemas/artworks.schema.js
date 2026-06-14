const Joi = require("joi");

const artworkId = Joi.number().integer().min(0);
const title = Joi.string().min(1).max(200);
const description = Joi.string().min(1).max(500);
const artworkType = Joi.string().min(1).max(100);
const publicationDate = Joi.date().iso().required() // este es formato de fecha iso 8601, el cliente debe enviar la fecha en este formato, ejemplo: 2023-12-31T23:59:59Z o 2026-05-29T15:30:00
const status = Joi.string().min(9).max(9).valid("pendiente", "publicada", "rechazada");
const creatorId = Joi.number().integer().min(0);
const xUserId = Joi.number().integer().min(0);
const images = Joi.array().min(1);

const schemaCreateArtwork = Joi.object({
  creatorId: creatorId.required(),
  title: title.required(),
  description: description.required(),
  artworkType: artworkType.required(),
  publicationDate: publicationDate.required(),
  status: status.required(),
  images: images.required()
});

const schemaUpdateArtwork = Joi.object({
  title: title.required(),
  description: description.required(),
  artworkType: artworkType.required(),
  publicationDate: publicationDate.required(),
  status: status.required(),
  images: images.required()
});

const schemaArtworksId = Joi.object({
  artworkId: artworkId.required()
});

const schemaArtworksHeader = Joi.object({
  "x-user-id": xUserId.required()
}).unknown(true);

module.exports = {
  schemaCreateArtwork,
  schemaUpdateArtwork,
  schemaArtworksId,
  schemaArtworksHeader
};

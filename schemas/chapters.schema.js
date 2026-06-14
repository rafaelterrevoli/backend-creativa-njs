const Joi = require("joi");

const artworkId = Joi.number().integer().min(0);
const chapterNumber = Joi.number().integer().min(1);
const title = Joi.string().min(1).max(200);
const publicationDate = Joi.date().iso().required() // este es formato de fecha iso 8601, el cliente debe enviar la fecha en este formato, ejemplo: 2023-12-31T23:59:59Z o 2026-05-29T15:30:00
const isPaid = Joi.boolean();
const price = Joi.number().precision(2).min(0);
const chapterId = Joi.number().integer().min(0);

const schemaCreateChapter = Joi.object({
  artworkId: artworkId.required(),
  chapterNumber: chapterNumber.required(),
  title: title.required(),
  publicationDate: publicationDate.required(),
  isPaid: isPaid.required(),
  price: price.required()
});

const schemaUpdateChapter = Joi.object({
  artworkId: artworkId.required(),
  chapterNumber: chapterNumber.required(),
  title: title.required(),
  publicationDate: publicationDate.required(),
  isPaid: isPaid.required(),
  price: price.required()
});

const schemaChapterId = Joi.object({
  chapterId: chapterId.required()
});

module.exports = {
  schemaCreateChapter,
  schemaUpdateChapter,
  schemaChapterId
};

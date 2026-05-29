const Joi = require("joi");

const userId = Joi.number().integer().min(0);
const creatorId = Joi.number().integer().min(0);
const artisticName = Joi.string().min(3).max(250);
const biography = Joi.string().min(10).max(500);
const socialMedia = Joi.string().min(5).max(50);
const xUserId = Joi.number().integer().min(0);


const schemaCreatorsCreate = Joi.object({
  userId: userId.required(),
  artisticName: artisticName.required(),
  biography: biography.required(),
  socialMedia: socialMedia.required()
});

const schemaCreatorsUpdate = Joi.object({
  artisticName: artisticName.required(),
  biography: biography.required(),
  socialMedia: socialMedia.required()
});

const schemaCreatorsId = Joi.object({
  creatorId: creatorId.required()
});

const schemaCreatorsHeader = Joi.object({
  "x-user-id": xUserId.required()
}).unknown(true);


module.exports = {
  schemaCreatorsCreate,
  schemaCreatorsId,
  schemaCreatorsUpdate,
  schemaCreatorsHeader
};

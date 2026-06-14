const Joi = require("joi");

const userId = Joi.number().integer().min(0);
const eventId = Joi.number().integer().min(0);
const title = Joi.string().min(3).max(250);
const description = Joi.string().min(10).max(500);
const latitude = Joi.number().min(-90).max(90).precision(6);
const longitude = Joi.number().min(-180).max(180).precision(6);
const region = Joi.string().min(3).max(100);
const commune = Joi.string().min(3).max(100);
const eventDate = Joi.date().iso().required() // este es formato de fecha iso 8601, el cliente debe enviar la fecha en este formato, ejemplo: 2023-12-31T23:59:59Z o 2026-05-29T15:30:00
const status = Joi.string().min(3).max(20);


const schemaEventsCreate = Joi.object({
  userId: userId.required(),
  title: title.required(),
  description: description.required(),
  latitude: latitude.required(),
  longitude: longitude.required(),
  region: region.required(),
  commune: commune.required(),
  eventDate: eventDate.required(),
  status: status.required()
});

const schemaEventsUpdate = Joi.object({
  eventId: eventId.required(),
  title: title.required(),
  description: description.required(),
  latitude: latitude.required(),
  longitude: longitude.required(),
  region: region.required(),
  commune: commune.required(),
  eventDate: eventDate.required(),
  status: status.required()
});

module.exports = {
  schemaEventsCreate,
  schemaEventsUpdate
};

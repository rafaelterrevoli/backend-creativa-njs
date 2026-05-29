const Joi = require("joi");

const userId = Joi.number().integer().min(0);
const name = Joi.string().min(2).max(50);
const email = Joi.string().email().min(5).max(50);
const password = Joi.string().min(8).max(30);
const commune = Joi.string().min(2).max(100);
const phone = Joi.string().min(9).max(12);
const address = Joi.string().min(2).max(200);
const age = Joi.number().integer().min(18).max(120);

const schemaUserId = Joi.object({
  userId: userId.required(),
});

const schemaUserCreate = Joi.object({
  name: name.required(),
  email: email.required(),
  password: password.required(),
  commune: commune.required(),
  phone: phone.required(),
  address: address.required(),
  age: age.required(),
});

const schemaUserLogin = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

module.exports = {
  schemaUserId,
  schemaUserCreate,
  schemaUserLogin,
};

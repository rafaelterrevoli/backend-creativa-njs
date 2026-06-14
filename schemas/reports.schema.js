const Joi = require("joi");

const userId = Joi.number().integer().min(0);
const commentId = Joi.number().integer().min(0);
const reportStatus = Joi.string().min(4).max(6).valid("open", "closed");
const reason = Joi.string().min(1).max(500);
const reportDate = Joi.date().iso().required() // este es formato de fecha iso 8601, el cliente debe enviar la fecha en este formato, ejemplo: 2023-12-31T23:59:59Z o 2026-05-29T15:30:00
const reportId = Joi.number().integer().min(0);

const schemaCreateReport = Joi.object({
  commentId: commentId.required(),
  userId: userId.required(),
  reportStatus: reportStatus.required(),
  reason: reason.required(),
  reportDate: reportDate.required(),
});

const schemaUpdateReport = Joi.object({
  commentId: commentId.required(),
  userId: userId.required(),
  reportStatus: reportStatus.required(),
  reason: reason.required(),
  reportDate: reportDate.required()
});

const schemaUpdateReportStatus = Joi.object({
  reportId: reportId.required(),
  reportStatus: reportStatus.required(),
});

const schemaReportId = Joi.object({
  reportId: reportId.required()
});

module.exports = {
  schemaCreateReport,
  schemaUpdateReport,
  schemaUpdateReportStatus,
  schemaReportId
};

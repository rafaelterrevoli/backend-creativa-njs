const express = require("express");
const reportsServices = require("../services/reports.services");
const validatorHandler = require("../middleware/validator.handler");
const validateJWT = require("../middleware/auth.handler");
const { schemaCreateReport, schemaUpdateReport, schemaReportId, schemaUpdateReportStatus} = require("../schemas/reports.schema");
const { schemaUserId } = require("../schemas/user.schema");
const { schemaCommentId } = require("../schemas/comments.schema");
const router = express.Router();


router.get(
  "/:reportId",
  validateJWT,
  validatorHandler(schemaReportId, "params"),
  async (req, res) => {
    const getReport = await reportsServices.getReport(req, res);
    return getReport;
  }
);

router.get(
  "/reportWithComment/:reportId",
  validateJWT,
  validatorHandler(schemaReportId, "params"),
  async (req, res) => {
    const getReportWithComment = await reportsServices.getReportWithComment(req, res);
    return getReportWithComment;
  }
);

router.get(
  "/users/:userId",
  validateJWT,
  validatorHandler(schemaUserId, "params"),
  async (req, res) => {
    const getAllReportsByUserId = await reportsServices.getAllReportsByUserId(req, res);
    return getAllReportsByUserId;
  }
);

router.get(
  "/comments/:commentId",
  validateJWT,
  validatorHandler(schemaCommentId, "params"),
  async (req, res) => {
    const getAllReportsByCommentId = await reportsServices.getAllReportsByCommentId(req, res);
    return getAllReportsByCommentId;
  }
);

router.post(
  "/",
  validateJWT,
  validatorHandler(schemaCreateReport, "body"),
  async (req, res) => {
    const createNewReport = await reportsServices.createNewReport(req, res);
    return createNewReport;
  }
);

router.put(
  "/:reportId",
  validateJWT,
  validatorHandler(schemaReportId, "params"),
  validatorHandler(schemaUpdateReport, "body"),
  async (req, res) => {
    const updateReport = await reportsServices.updateReport(req, res);
    return updateReport;
  }
);

router.put(
  "/",
  validateJWT,
  validatorHandler(schemaUpdateReportStatus, "body"),
  async (req, res) => {
    const updateReportStatus = await reportsServices.updateReportStatus(req, res);
    return updateReportStatus;
  }
);

router.delete(
  "/:reportId",
  validateJWT,
  validatorHandler(schemaReportId, "params"),
  async (req, res) => {
    const deleteReport = await reportsServices.deleteReport(req, res);
    return deleteReport;
  }
);

module.exports = router;

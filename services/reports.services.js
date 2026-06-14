const pool = require("../database/postgres");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();
const SECRET_KEY = process.env.SECRET_KEY;

const  getReport = async (req, res) => {
  try {
    const { reportId } = req.params;
    const query = "SELECT * FROM reports WHERE report_id = $1";
    const response = await pool.query(query, [reportId]);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "No se encontró reporte para este ID",
        code: 404,
      });
    }
    const report = response.rows[0];
    res.status(200).json({
        reportId: report.report_id,
        userId: report.user_id,
        commentId: report.comment_id,
        reportStatus: report.report_status,
        reason: report.reason,
        reportDate: report.report_date,
        result: {
          message: "Reporte obtenido exitosamente",
          code: 200,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al obtener el reporte", code: 500 });
  }
};

const  getReportWithComment = async (req, res) => {
  try {
    const { reportId } = req.params;
    const query = `SELECT
      r.report_id,
      r.comment_id,
      r.user_id,
      r.report_status,
      r.reason,
      r.report_date,
      c.contents
    FROM 
      reports r
    JOIN 
      "comments" c ON r.comment_id = c.comment_id
    WHERE 
    r.report_id = $1;`; 
    const response = await pool.query(query, [reportId]);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "No se encontró reporte para este ID",
        code: 404,
      });
    }
    const report = response.rows[0];
    res.status(200).json({
        reportId: report.report_id,
        userId: report.user_id,
        commentId: report.comment_id,
        reportStatus: report.report_status,
        reason: report.reason,
        reportDate: report.report_date,
        commentContents: report.contents,
        result: {
          message: "Reporte obtenido exitosamente",
          code: 200,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al obtener el reporte", code: 500 });
  }
};


const  getAllReportsByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    const query = "SELECT * FROM reports WHERE user_id = $1 ORDER BY report_date DESC";
    const response = await pool.query(query, [userId]);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "No se encontraron reportes para este usuario",
        code: 404,
      });
    }
    res.status(200).json({
        reports: response.rows.map(report => ({
        reportId: report.report_id,
        userId: report.user_id,
        commentId: report.comment_id,
        reportStatus: report.report_status,
        reason: report.reason,
        reportDate: report.report_date,
        })),
        result: {
          message: "Reportes obtenidos exitosamente",
          code: 200,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al obtener los reportes", code: 500 });
  }
};

const  getAllReportsByCommentId = async (req, res) => {
  try {
    const { commentId } = req.params;
    const query = "SELECT * FROM reports WHERE comment_id = $1 ORDER BY report_date DESC";
    const response = await pool.query(query, [commentId]);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "No se encontraron reportes para este comentario",
        code: 404,
      });
    }
    res.status(200).json({
        reports: response.rows.map(report => ({
        reportId: report.report_id,
        userId: report.user_id,
        commentId: report.comment_id,
        reportStatus: report.report_status,
        reason: report.reason,
        reportDate: report.report_date,
        })),
        result: {
          message: "Reportes obtenidos exitosamente",
          code: 200,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al obtener los reportes", code: 500 });
  }
};

const createNewReport = async (req, res) => {
  try {
    const {commentId, userId, reportStatus, reason, reportDate } = req.body;
    const query =
      "INSERT INTO reports (comment_id, user_id, report_status, reason, report_date) VALUES ($1, $2, $3, $4, $5) RETURNING *;";
    const values = [commentId, userId, reportStatus, reason, reportDate];
    const response = await pool.query(query, values);
    const report = response.rows[0];
    res.status(201).json({
      reportId: report.report_id,
      commentId: report.comment_id,
      userId: report.user_id,
      reportStatus: report.report_status,
      reason: report.reason,
      reportDate: report.report_date,
      result: {
      message: "Reporte registrado exitosamente",
      code: 201,
      },
    });
  } catch (error) {
      console.log("Codigo de error de postgre:", error.code);
      console.log("Mensaje de error:", error.message);
      res.status(500).json({ message: "Ocurrio un error al registrar el reporte", code: 500 });
  }
};

const updateReport = async (req, res) => {
  try {
    const { reportId } = req.params;
    token = req.headers.authorization;
    const { role } = jwt.verify(token, SECRET_KEY);
    if (role !== "admin") {
      return res.status(401).json({
        message: "No autorizado, solo administradores pueden actualizar reportes",
        code: 401,
      });
    }
    const { commentId, userId, reportStatus, reason, reportDate } = req.body;
    const query = `UPDATE reports
    SET 
        comment_id = $1,
        user_id = $2,
        report_status = $3,
        reason = $4,
        report_date = $5
    WHERE 
        report_id = $6 RETURNING *;`;
    const values = [commentId, userId, reportStatus, reason, reportDate, reportId];
    const response = await pool.query(query, values);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "Reporte no encontrado ",
        code: 404,
      });
    }
    const report = response.rows[0];
    res.status(200).json({
      reportId: report.report_id,
      userId: report.user_id,
      reportStatus: report.report_status,
      reason: report.reason,
      reportDate: report.report_date,
      result: {
      message: "Reporte actualizado exitosamente",
      code: 200,
      }
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al actualizar el reporte", code: 500 });
  }
};

const updateReportStatus = async (req, res) => {
  try {
    token = req.headers.authorization;
    const { role } = jwt.verify(token, SECRET_KEY);
    if (role !== "admin") {
      return res.status(401).json({
        message: "No autorizado, solo administradores pueden actualizar reportes",
        code: 401,
      });
    }
    const { reportId, reportStatus } = req.body;
    const query = `UPDATE reports
    SET 
        report_status = $1
    WHERE 
        report_id = $2 RETURNING *;`;
    const values = [reportStatus, reportId];
    const response = await pool.query(query, values);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "Reporte no encontrado ",
        code: 404,
      });
    }
    const report = response.rows[0];
    res.status(200).json({
      reportId: report.report_id,
      userId: report.user_id,
      reportStatus: report.report_status,
      reason: report.reason,
      reportDate: report.report_date,
      result: {
      message: "Reporte actualizado exitosamente",
      code: 200,
      }
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al actualizar el reporte", code: 500 });
  }
};

const deleteReport = async (req, res) => {
  try {
    const { reportId } = req.params;
    const query = "DELETE FROM reports WHERE report_id = $1 RETURNING *;";
    const response = await pool.query(query, [reportId]);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "Reporte no encontrado",
        code: 404,
      });
    }
    res.status(200).json({
      message: "Reporte eliminado exitosamente",
      code: 200,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al eliminar el reporte", code: 500 });
  }
};

module.exports = {
  getAllReportsByUserId,
  getAllReportsByCommentId,
  getReportWithComment,
  getReport,
  createNewReport,
  updateReport,
  updateReportStatus,
  deleteReport,
};

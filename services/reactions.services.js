const pool = require("../database/postgres");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();
const SECRET_KEY = process.env.SECRET_KEY;

const  getReaction = async (req, res) => {
  try {
    const { reactionId } = req.params;
    const query = "SELECT * FROM reactions WHERE reaction_id = $1";
    const response = await pool.query(query, [reactionId]);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "No se encontró reacción para este ID",
        code: 404,
      });
    }
    const reaction = response.rows[0];
    res.status(200).json({
        reactionId: reaction.reaction_id,
        userId: reaction.user_id,
        artworkId: reaction.artwork_id,
        reactionType: reaction.reaction_type,
        reactionDate: reaction.reaction_date,
        result: {
          message: "Reacción obtenida exitosamente",
          code: 200,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al obtener la reacción", code: 500 });
  }
};

const  getAllReactionsByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    const query = "SELECT * FROM reactions WHERE user_id = $1 ORDER BY reaction_date DESC";
    const response = await pool.query(query, [userId]);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "No se encontraron reacciones para este usuario",
        code: 404,
      });
    }
    res.status(200).json({
        reactions: response.rows.map(reaction => ({
        reactionId: reaction.reaction_id,
        userId: reaction.user_id,
        artworkId: reaction.artwork_id,
        reactionType: reaction.reaction_type,
        reactionDate: reaction.reaction_date,
        })),
        result: {
          message: "Reacciones obtenidas exitosamente",
          code: 200,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al obtener las reacciones", code: 500 });
  }
};

const  getAllReactionsByArtworkId = async (req, res) => {
  try {
    const { artworkId } = req.params;
    const query = "SELECT * FROM reactions WHERE artwork_id = $1 ORDER BY reaction_date DESC";
    const response = await pool.query(query, [artworkId]);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "No se encontraron reacciones para esta obra",
        code: 404,
      });
    }
    res.status(200).json({
        reactions: response.rows.map(reaction => ({
        reactionId: reaction.reaction_id,
        userId: reaction.user_id,
        artworkId: reaction.artwork_id,
        reactionType: reaction.reaction_type,
        reactionDate: reaction.reaction_date,
        })),
        result: {
          message: "Reacciones obtenidas exitosamente",
          code: 200,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al obtener las reacciones", code: 500 });
  }
};

const createNewReaction = async (req, res) => {
  try {
    const {artworkId, userId, reactionType, reactionDate } = req.body;
    const query =
      "INSERT INTO reactions (artwork_id, user_id, reaction_type, reaction_date) VALUES ($1, $2, $3, $4) RETURNING *;";
    const values = [artworkId, userId, reactionType, reactionDate];
    const response = await pool.query(query, values);
    const reaction = response.rows[0];
    res.status(201).json({
      reactionId: reaction.reaction_id,
      artworkId: reaction.artwork_id,
      userId: reaction.user_id,
      reactionType: reaction.reaction_type,
      reactionDate: reaction.reaction_date,
      result: {
      message: "Reacción registrada exitosamente",
      code: 201,
      },
    });
  } catch (error) {
      if (error.code === "23505") {
      res.status(409).json({ message: "El usuario ya tiene una reacción registrada para esta obra", code: 409 });
      console.error("Detalle del error:", error.detail);
      console.error("Constraint:", error.constraint);
    } else {
      console.log("Codigo de error de postgre:", error.code);
      console.log("Mensaje de error:", error.message);
      res.status(500).json({ message: "Ocurrio un error al registrar la reacción", code: 500 });
    }
  }
};

const updateReaction = async (req, res) => {
  try {
    const { reactionId } = req.params;
    token = req.headers.authorization;
    const { role } = jwt.verify(token, SECRET_KEY);
    if (role !== "admin") {
      return res.status(401).json({
        message: "No autorizado, solo administradores pueden actualizar reacciones",
        code: 401,
      });
    }
    const { artworkId, userId, reactionType, reactionDate } = req.body;
    const query = `UPDATE reactions
    SET 
        artwork_id = $1,
        user_id = $2,
        reaction_type = $3,
        reaction_date = $4
    WHERE 
        reaction_id = $5 RETURNING *;`;
    const values = [artworkId, userId, reactionType, reactionDate, reactionId];
    const response = await pool.query(query, values);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "Reacción no encontrada ",
        code: 404,
      });
    }
    const reaction = response.rows[0];
    res.status(200).json({
      reactionId: reaction.reaction_id,
      userId: reaction.user_id,
      artworkId: reaction.artwork_id,
      reactionType: reaction.reaction_type,
      reactionDate: reaction.reaction_date,
      result: {
      message: "Reacción actualizada exitosamente",
      code: 200,
      }
    });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ message: "Ocurrió un error al actualizar la reacción", code: 500 });
  }
};

const deleteReaction = async (req, res) => {
  try {
    const { reactionId } = req.params;
    const query = "DELETE FROM reactions WHERE reaction_id = $1 RETURNING *;";
    const response = await pool.query(query, [reactionId]);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "Reacción no encontrada",
        code: 404,
      });
    }
    res.status(200).json({
      message: "Reacción eliminada exitosamente",
      code: 200,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al eliminar la reacción", code: 500 });
  }
};

module.exports = {
  getAllReactionsByUserId,
  getAllReactionsByArtworkId,
  getReaction,
  createNewReaction,
  updateReaction,
  deleteReaction,
};

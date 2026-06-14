const pool = require("../database/postgres");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();
const SECRET_KEY = process.env.SECRET_KEY;

const  getAllCommentsByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    const query = "SELECT * FROM comments WHERE user_id = $1 AND is_reported = false ORDER BY created_at DESC";
    const response = await pool.query(query, [userId]);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "No se encontraron comentarios para este usuario",
        code: 404,
      });
    }
    res.status(200).json({
        comments: response.rows.map(comment => ({
        commentId: comment.comment_id,
        userId: comment.user_id,
        artworkId: comment.artwork_id,
        chapterId: comment.chapter_id,
        content: comment.contents,
        createdAt: comment.created_at,
        isReported: comment.is_reported,
        })),
        result: {
          message: "Comentarios obtenidos exitosamente",
          code: 200,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al obtener los comentarios", code: 500 });
  }
};


const  getAllCommentsByArtworkId = async (req, res) => {
  try {
    const { artworkId } = req.params;
    const query = "SELECT * FROM comments WHERE artwork_id = $1 ORDER BY created_at DESC";
    const response = await pool.query(query, [artworkId]);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "No se encontraron comentarios para esta obra",
        code: 404,
      });
    }
    res.status(200).json({
        comments: response.rows.map(comment => ({
        commentId: comment.comment_id,
        userId: comment.user_id,
        artworkId: comment.artwork_id,
        chapterId: comment.chapter_id,
        content: comment.contents,
        createdAt: comment.created_at,
        isReported: comment.is_reported,
        })),
        result: {
          message: "Comentarios obtenidos exitosamente",
          code: 200,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al obtener los comentarios", code: 500 });
  }
};

const   getAllCommentsByChapterId = async (req, res) => {
  try {
    const { chapterId } = req.params;
    const query = "SELECT * FROM comments WHERE chapter_id = $1 ORDER BY created_at DESC";
    const response = await pool.query(query, [chapterId]);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "No se encontraron comentarios para este capítulo",
        code: 404,
      });
    }
    res.status(200).json({
        comments: response.rows.map(comment => ({
        commentId: comment.comment_id,
        userId: comment.user_id,
        artworkId: comment.artwork_id,
        chapterId: comment.chapter_id,
        content: comment.contents,
        createdAt: comment.created_at,
        isReported: comment.is_reported,
        })),
        result: {
          message: "Comentarios obtenidos exitosamente",
          code: 200,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al obtener los comentarios", code: 500 });
  }
};

const createNewComment = async (req, res) => {
  try {
    const { userId, artworkId, chapterId, contents, createdAt } = req.body;
    const query =
      "INSERT INTO comments (user_id, artwork_id, chapter_id, contents, created_at, is_reported) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *;";
    const values = [userId, artworkId, chapterId, contents, createdAt, false];
    const response = await pool.query(query, values);
    const comment = response.rows[0];
    res.status(201).json({
      commentId: comment.comment_id,
      userId: comment.user_id,
      artworkId: comment.artwork_id,
      chapterId: comment.chapter_id,
      contents: comment.contents,
      createdAt: comment.created_at,
      result: {
      message: "Comentario registrado exitosamente",
      code: 201,
      },
    });
  } catch (error) {
      console.log("Mensaje de error:", error.message);
      res.status(500).json({ message: "Ocurrio un error al registrar el comentario", code: 500 });
  }
};

const updateCommentReported = async (req, res) => {
  try {
    const { commentId } = req.params;
    const query = `UPDATE comments
    SET 
        is_reported = $1
    WHERE 
        comment_id = $2 RETURNING *;`;
    const values = [ true, commentId];
    const response = await pool.query(query, values);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "Comentario no encontrado ",
        code: 404,
      });
    }
    const comment = response.rows[0];
    res.status(200).json({
      commentId: comment.comment_id,
      artworkId: comment.artwork_id,
      chapterId: comment.chapter_id,
      userId: comment.user_id,
      contents: comment.contents,
      createdAt: comment.created_at,
      isReported: comment.is_reported,
      result: {
      message: "Comentario actualizado exitosamente",
      code: 200,
      }
    });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ message: "Ocurrió un error al actualizar el comentario", code: 500 });
  }
};

const updateComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    token = req.headers.authorization;
    const { role } = jwt.verify(token, SECRET_KEY);
    if (role !== "admin") {
      return res.status(401).json({
        message: "No autorizado, solo administradores pueden actualizar comentarios",
        code: 401,
      });
    }
    const { userId, artworkId, chapterId, contents, createdAt, isReported } = req.body;
    const query = `UPDATE comments
    SET 
        user_id = $1,
        artwork_id = $2,
        chapter_id = $3,
        contents = $4,
        created_at = $5,
        is_reported = $6
    WHERE 
        comment_id = $7 RETURNING *;`;
    const values = [userId, artworkId, chapterId, contents, createdAt, isReported, commentId];
    const response = await pool.query(query, values);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "Comentario no encontrado ",
        code: 404,
      });
    }
    const comment = response.rows[0];
    res.status(200).json({
      commentId: comment.comment_id,
      userId: comment.user_id,
      artworkId: comment.artwork_id,
      chapterId: comment.chapter_id,
      userId: comment.user_id,
      contents: comment.contents,
      createdAt: comment.created_at,
      isReported: comment.is_reported,
      result: {
      message: "Comentario actualizado exitosamente",
      code: 200,
      }
    });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ message: "Ocurrió un error al actualizar el comentario", code: 500 });
  }
};

const deleteComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const query = "DELETE FROM comments WHERE comment_id = $1 RETURNING *;";
    const response = await pool.query(query, [commentId]);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "Comentario no encontrado",
        code: 404,
      });
    }
    res.status(200).json({
      message: "Comentario eliminado exitosamente",
      code: 200,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al eliminar el comentario", code: 500 });
  }
};

module.exports = {
  getAllCommentsByUserId,
  getAllCommentsByArtworkId,
  getAllCommentsByChapterId,
  createNewComment,
  updateComment,
  updateCommentReported,
  deleteComment,
};

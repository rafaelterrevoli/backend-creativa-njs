const pool = require("../database/postgres");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();
const SECRET_KEY = process.env.SECRET_KEY;

const  getAllChaptersByArtwork = async (req, res) => {
  try {
    const { artworkId } = req.params;
    const query = "SELECT * FROM chapter WHERE artwork_id = $1";
    const response = await pool.query(query, [artworkId]);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "No se encontraron capítulos para esta obra",
        code: 404,
      });
    }
    res.status(200).json({
        chapters: response.rows.map(chapter => ({
        chapterId: chapter.chapter_id,
        artworkId: chapter.artwork_id,
        chapterNumber: chapter.chapter_number,
        title: chapter.title,
        publicationDate: chapter.publication_date,
        isPaid: chapter.is_paid,
        price: chapter.price,
        })),
        result: {
          message: "Capítulos obtenidos exitosamente",
          code: 200,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al obtener los capítulos", code: 500 });
  }
};

const  getChapterById = async (req, res) => {
  try {
    const { chapterId } = req.params;
    const query = "SELECT * FROM chapter WHERE chapter_id = $1";
    const response = await pool.query(query, [chapterId]);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "Capítulo no encontrado o no existe",
        code: 404,
      });
    }
    const chapter = response.rows[0];
    res.status(200).json({
        chapterId: chapter.chapter_id,
        artworkId: chapter.artwork_id,
        chapterNumber: chapter.chapter_number,
        title: chapter.title,
        publicationDate: chapter.publication_date,
        isPaid: chapter.is_paid,
        price: chapter.price,
        result: {
          message: "Capítulo obtenido exitosamente",
          code: 200,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al obtener el capítulo", code: 500 });
  }
};


const createNewChapter = async (req, res) => {
  try {
    const { artworkId, chapterNumber, title, publicationDate, isPaid, price } = req.body;
    const query =
      "INSERT INTO chapter (artwork_id, chapter_number, title, publication_date, is_paid, price) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *;";
    const values = [artworkId, chapterNumber, title, publicationDate, isPaid, price];
    const response = await pool.query(query, values);
    const chapter = response.rows[0];
    res.status(201).json({
      chapterId: chapter.chapter_id,
      artworkId: chapter.artwork_id,
      chapterNumber: chapter.chapter_number,
      title: chapter.title,
      publicationDate: chapter.publication_date,
      isPaid: chapter.is_paid,
      price: chapter.price,
      result: {
      message: "Capítulo registrado exitosamente",
      code: 201,
      },
    });
  } catch (error) {
      console.log("Mensaje de error:", error.message);
      res.status(500).json({ message: "Ocurrio un error al registrar el capítulo", code: 500 });
  }
};

const updateChapter = async (req, res) => {
  try {
    const { chapterId } = req.params;
    /*
    const token = req.headers.authorization;
    const { role } = jwt.verify(token, SECRET_KEY);
    if (role !== "admin") {
      return res.status(401).json({
        message: "No autorizado, solo administradores pueden actualizar capítulos",
        code: 401,
      });
    }
    */
    const { artworkId, chapterNumber, title, publicationDate, isPaid, price } = req.body;
    const query = `UPDATE chapter
    SET 
        artwork_id = $1,
        chapter_number = $2,
        title = $3,
        publication_date = $4,
        is_paid = $5,
        price = $6
    WHERE 
        chapter_id = $7 RETURNING *;`;
    const values = [artworkId, chapterNumber, title, publicationDate, isPaid, price, chapterId];
    const response = await pool.query(query, values);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "Capítulo no encontrado ",
        code: 404,
      });
    }
    const chapter = response.rows[0];
    res.status(200).json({
      chapterId: chapter.chapter_id,
      artworkId: chapter.artwork_id,
      chapterNumber: chapter.chapter_number,
      title: chapter.title,
      publicationDate: chapter.publication_date,
      isPaid: chapter.is_paid,
      price: chapter.price,
      result: {
      message: "Capítulo actualizado exitosamente",
      code: 200,
      }
    });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ message: "Ocurrió un error al actualizar el capítulo", code: 500 });
  }
};

const deleteChapter = async (req, res) => {
  try {
    const { chapterId } = req.params;
    const query = "DELETE FROM chapter WHERE chapter_id = $1 RETURNING *;";
    const response = await pool.query(query, [chapterId]);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "Capítulo no encontrado",
        code: 404,
      });
    }
    res.status(200).json({
      message: "Capítulo eliminado exitosamente",
      code: 200,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al eliminar el capítulo", code: 500 });
  }
};

module.exports = {
  getAllChaptersByArtwork,
  getChapterById,
  createNewChapter,
  updateChapter,
  deleteChapter,
};

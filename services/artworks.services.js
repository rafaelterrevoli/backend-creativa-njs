const pool = require("../database/postgres");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();
const SECRET_KEY = process.env.SECRET_KEY;

const  getAllArtWorkByCreator = async (req, res) => {
  try {
    /* 
    const token = req.headers.authorization;
    const userId = req.headers["x-user-id"]; // Obtener el userId del encabezado personalizado. Usa notación de corchetes, que es la forma correcta cuando el nombre tiene guiones.
    const { userId: tokenUserId } = jwt.verify(token, SECRET_KEY); //desestructuración con alias: toma userId y lo renombra a tokenUserId.
    if (parseInt(userId) !== tokenUserId) {
      return res.status(401).json({
        message: "No autorizado, token no pertenece al usuario",
        code: 401,
      });
    }
    */
    const { creatorId } = req.params;
    const query = "SELECT * FROM artwork WHERE creator_id = $1";
    const response = await pool.query(query, [creatorId]);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "Creador no tiene obras registradas o creador no encontrado",
        code: 404,
      });
    }
    res.status(200).json({
        artworks: response.rows.map(artwork => ({
        artworkId: artwork.artwork_id,
        creatorId: artwork.creator_id,
        title: artwork.title,
        description: artwork.description,
        artworkType: artwork.artwork_type,
        publicationDate: artwork.publication_date,
        status: artwork.status,
        images: artwork.images,
        })),
        result: {
          message: "Obras del creador obtenidas exitosamente",
          code: 200,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al obtener las obras del creador", code: 500 });
  }
};

const  getArtworkById = async (req, res) => {
  try {
    const { artworkId } = req.params;
    const query = "SELECT * FROM artwork WHERE artwork_id = $1";
    const response = await pool.query(query, [artworkId]);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "Obra no encontrada o no existe",
        code: 404,
      });
    }
    const artwork = response.rows[0];
    res.status(200).json({
        artworkId: artwork.artwork_id,
        creatorId: artwork.creator_id,
        title: artwork.title,
        description: artwork.description,
        artworkType: artwork.artwork_type,
        publicationDate: artwork.publication_date,
        status: artwork.status,
        images: artwork.images,
        result: {
          message: "Obra obtenida exitosamente",
          code: 200,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al obtener la obra", code: 500 });
  }
};


const createNewArtwork = async (req, res) => {
  try {
    const { creatorId, title, description, artworkType, publicationDate, status, images } = req.body;
    const query =
      "INSERT INTO artwork (creator_id, title, description, artwork_type, publication_date, status, images) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *;";
    const values = [creatorId, title, description, artworkType, publicationDate, status, JSON.stringify(images)];
    const response = await pool.query(query, values);
    //res.status(201).json(response.rows[0]);
    const artwork = response.rows[0];
    res.status(201).json({
      artworkId: artwork.artwork_id,
      creatorId: artwork.creator_id,
      title: artwork.title,
      description: artwork.description,
      artworkType: artwork.artwork_type,
      publicationDate: artwork.publication_date,
      status: artwork.status,
      images: artwork.images,
      result: {
      message: "Obra registrada exitosamente",
      code: 201,
      },
    });
  } catch (error) {
      console.log("Mensaje de error:", error.message);
      res.status(500).json({ message: "Ocurrio un error al registrar la obra", code: 500 });
  }
};

const updateArtwork = async (req, res) => {
  try {
    const { artworkId } = req.params;
    const token = req.headers.authorization;
    const { role } = jwt.verify(token, SECRET_KEY);
    if (role !== "admin") {
      return res.status(401).json({
        message: "No autorizado, solo administradores pueden actualizar obras",
        code: 401,
      });
    }
     const { title, description, artworkType, publicationDate, status, images } = req.body;
    const query = `UPDATE artwork
    SET 
        title = $1,
        description = $2,
        artwork_type = $3,
        publication_date = $4,
        status = $5,
        images = $6
    WHERE 
        artwork_id = $7 RETURNING *;`;
    const values = [title, description, artworkType, publicationDate, status, JSON.stringify(images), artworkId];
    const response = await pool.query(query, values);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "Obra no encontrada ",
        code: 404,
      });
    }
    const artwork = response.rows[0];
    res.status(200).json({
      artworkId: artwork.artwork_id,
      creatorId: artwork.creator_id,
      title: artwork.title,
      description: artwork.description,
      artworkType: artwork.artwork_type,
      publicationDate: artwork.publication_date,
      status: artwork.status,
      images: artwork.images,
      result: {
      message: "Obra actualizada exitosamente",
      code: 200,
      }
    });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ message: "Ocurrió un error al actualizar la obra", code: 500 });
  }
};

module.exports = {
  getAllArtWorkByCreator,
  getArtworkById,
  createNewArtwork,
  updateArtwork,
};

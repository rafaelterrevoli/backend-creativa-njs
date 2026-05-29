const pool = require("../database/postgres");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();
const SECRET_KEY = process.env.SECRET_KEY;

const getOneCreator = async (req, res) => {
  try {
    const { userId } = req.params;
    const token = req.headers.authorization;
    const { userId: tokenUserId } = jwt.verify(token, SECRET_KEY); //desestructuración con alias: toma userId y lo renombra a tokenUserId.
    if (parseInt(userId) !== tokenUserId) {
      return res.status(401).json({
        message: "No autorizado, token no pertenece al usuario",
        code: 401,
      });
    }
    const query = "SELECT * FROM creator WHERE user_id = $1";
    const response = await pool.query(query, [userId]);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "Usuario no tiene un perfil de creador",
        code: 404,
      });
    }
    /*
    //* Verificar que el token corresponda al usuario solicitado pero comparando el user_id de la BD con el userId del token.
    //* La desventaga de esta forma es que se hace una consulta a la BD antes de verificar el token, lo que puede generar una consulta innecesaria si el token no es válido o no corresponde al usuario.
    const token = req.headers.authorization;
    const { userId: tokenUserId } = jwt.verify(token, SECRET_KEY); //desestructuración con alias: toma userId y lo renombra a tokenUserId.
    if (response.rows[0].user_id !== parseInt(tokenUserId)) {
      return res.status(401).json({
        message: "No autorizado, token no pertenece al usuario",
        code: 401,
      });
    }
    */
    // res.status(200).json(response.rows[0]); response sin formato, sin mensaje adicional
    const creator = response.rows[0];
    res.status(200).json({
      creatorId: creator.creator_id,
      userId: creator.user_id,
      artisticName: creator.artistic_name,
      biography: creator.biography,
      socialMedia: creator.social_media,
      totalFollowers: creator.total_followers,
      result: {
      message: "Perfil de creador obtenido exitosamente",
      code: 200,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al obtener el creador", code: 500 });
  }
};

const createNewCreator = async (req, res) => {
  try {
    const token = req.headers.authorization;
    const userIdRequestBody = req.body.userId;
    const { userId: tokenUserId } = jwt.verify(token, SECRET_KEY); //desestructuración con alias: toma userId y lo renombra a tokenUserId.
    if (userIdRequestBody !== parseInt(tokenUserId)) {
      return res.status(401).json({
        message: "No autorizado, token no pertenece al usuario",
        code: 401,
      });
    }
    const { userId, artisticName, biography, socialMedia } = req.body;
    const query =
      "INSERT INTO creator (user_id, artistic_name, biography, social_media) VALUES ($1, $2, $3, $4) RETURNING *;";
    const values = [userId, artisticName, biography, socialMedia];
    const response = await pool.query(query, values);
    //res.status(201).json(response.rows[0]);
    const creator = response.rows[0];
    res.status(201).json({
      creatorId: creator.creator_id,
      userId: creator.user_id,
      artisticName: creator.artistic_name,
      biography: creator.biography,
      socialMedia: creator.social_media,
      totalFollowers: creator.total_followers,
      result: {
      message: "Perfil de creador registrado exitosamente",
      code: 201,
      },
    });
  } catch (error) {
    if (error.code === "23505") {
      res.status(409).json({ message: "El usuario ya tiene un perfil de creador", code: 409 });
      console.error("Detalle del error:", error.detail);
      console.error("Constraint:", error.constraint);
    } else {
      console.log("Codigo de error de postgre:", error.code);
      console.log("Mensaje de error:", error.message);
      res.status(500).json({ message: "Ocurrio un error al registrar el creador", code: 500 });
    }
  }
};

const updateCreator = async (req, res) => {
  try {
    const { userId } = req.params;
    const token = req.headers.authorization;
    //const userId = req.headers["x-user-id"]; // Obtener el userId del encabezado personalizado. Usa notación de corchetes, que es la forma correcta cuando el nombre tiene guiones.
    const { userId: tokenUserId } = jwt.verify(token, SECRET_KEY); //desestructuración con alias: toma userId y lo renombra a tokenUserId.
    if (parseInt(userId) !== tokenUserId) {
      return res.status(401).json({
        message: "No autorizado, token no pertenece al usuario",
        code: 401,
      });
    }
    const { artisticName, biography, socialMedia } = req.body;
    const query = `UPDATE creator
    SET 
        artistic_name = $1,
        biography = $2,
        social_media = $3
    WHERE 
        user_id = $4 RETURNING *;`;
    const values = [artisticName, biography, socialMedia, userId];
    const response = await pool.query(query, values);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "Creador no encontrado",
        code: 404,
      });
    }
    const creator = response.rows[0];
    res.status(200).json({
      creatorId: creator.creator_id,
      userId: creator.user_id,
      artisticName: creator.artistic_name,
      biography: creator.biography,
      socialMedia: creator.social_media,
      totalFollowers: creator.total_followers,
      result: {
      message: "Perfil de creador actualizado exitosamente",
      code: 200,
      }
    });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ message: "Ocurrió un error al actualizar el creador", code: 500 });
  }
};

module.exports = {
  getOneCreator,
  createNewCreator,
  updateCreator,
};

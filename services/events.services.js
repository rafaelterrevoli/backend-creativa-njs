const pool = require("../database/postgres");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();
const SECRET_KEY = process.env.SECRET_KEY;

const getAllEvent = async (req, res) => {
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
    const query = "SELECT * FROM events WHERE user_id = $1 and status = 'activo' ORDER BY event_date ASC;";
    const response = await pool.query(query, [userId]);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "Usuario no tiene eventos",
        code: 404,
      });
    }
    res.status(200).json({
        events: response.rows.map(event => ({
        eventId: event.event_id,
        userId: event.user_id,
        title: event.title,
        description: event.description,
        latitude: event.latitude,
        longitude: event.longitude,
        region: event.region,
        commune: event.commune,
        eventDate: event.event_date,
        status: event.status,
        })),
        result: {
          message: "Eventos activos obtenidos exitosamente",
          code: 200,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al obtener los eventos", code: 500 });
  }
};

const createNewEvent = async (req, res) => {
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
    const { userId, title, description, latitude, longitude, region, commune, eventDate, status } = req.body;
    const query =
      "INSERT INTO events (user_id, title, description, latitude, longitude, region, commune, event_date, status) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *;";
    const values = [userId, title, description, latitude, longitude, region, commune, eventDate, status];
    const response = await pool.query(query, values);
    const event = response.rows[0];
    res.status(201).json({
      eventId: event.event_id,
      userId: event.user_id,
      title: event.title,
      description: event.description,
      latitude: event.latitude,
      longitude: event.longitude,
      region: event.region,
      commune: event.commune,
      eventDate: event.event_date,
      status: event.status,
      result: {
      message: "Evento registrado exitosamente",
      code: 201,
      },
    });
  } catch (error) {
      console.log("Mensaje de error:", error.message);
      res.status(500).json({ message: "Ocurrio un error al registrar el evento", code: 500 });
    }
};

const updateEvent = async (req, res) => {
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
    const { eventId, title, description, latitude, longitude, region, commune, eventDate, status } = req.body;
    const query = `UPDATE events
    SET 
        title = $1,
        description = $2,
        latitude = $3,
        longitude = $4,
        region = $5,
        commune = $6,
        event_date = $7,
        status = $8
    WHERE 
        event_id = $9 AND user_id = $10 RETURNING *;`;
    const values = [title, description, latitude, longitude, region, commune, eventDate, status, eventId, userId];
    const response = await pool.query(query, values);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "Evento no encontrado",
        code: 404,
      });
    }
    const event = response.rows[0];
    res.status(200).json({
      eventId: event.event_id,
      userId: event.user_id,
      title: event.title,
      description: event.description,
      latitude: event.latitude,
      longitude: event.longitude,
      region: event.region,
      commune: event.commune,
      eventDate: event.event_date,
      status: event.status,
      result: {
      message: "Evento actualizado exitosamente",
      code: 200,
      }
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al actualizar el evento", code: 500 });
  }
};

module.exports = {
  getAllEvent,
  createNewEvent,
  updateEvent,
};

const pool = require("../database/postgres");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();
const SECRET_KEY = process.env.SECRET_KEY;
const EXPIRE_TIME_TOKEN = process.env.EXPIRE_TIME_TOKEN;

const getUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const token = req.headers.authorization;
    const { email } = jwt.verify(token, SECRET_KEY);
    const query = "SELECT * FROM users WHERE user_id = $1";
    const response = await pool.query(query, [userId]);
    if (!response.rows.length) {
      return res.status(404).json({
        message: "Usuario no existe",
        code: 404,
      });
    }
    if (response.rows[0].email !== email) {
      return res.status(401).json({
        message: "No autorizado, token no pertenece al usuario",
        code: 401,
      });
    }
    const user = response.rows[0];
    res.status(200).json({
      userId: user.user_id,
      name: user.name,
      email: user.email,
      role: user.role,
      commune: user.commune,
      phone: user.phone,
      address: user.address,
      age: user.age,
      registration_date: user.registration_date,
      result: {
      message: "Perfil del usuario obtenido exitosamente",
      code: 200,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrio un error al obtner el usuario", code: 500 });
  }
};

const createNewUser = async (req, res) => {
  try {
    const { name, email, password, commune, phone, address, age } = req.body;
    const query =
      `INSERT INTO users (name, email, password_hash, role, commune, phone, address, age, registration_date) 
      VALUES ($1, $2, $3, 'client', $4, $5, $6, $7, CURRENT_TIMESTAMP) RETURNING *;`;
    const values = [
      name,
      email,
      bcrypt.hashSync(password),
      commune,
      phone,
      address,
      age,
    ];
    const response = await pool.query(query, values);
    const user = response.rows[0];
    res.status(201).json({
      userId: user.user_id,
      name: user.name,
      email: user.email,
      commune: user.commune,
      phone: user.phone,
      address: user.address,
      age: user.age,
      result: {
      message: "Usuario registrado exitosamente",
      code: 201,
      },
    });
  } catch (error) {
    if (error.code === "23505") {
      res.status(409).json({ message: "El email ya esta registrado", code: 409 });
      console.error("Detalle del error:", error.detail);
      console.error("Constraint:", error.constraint);
    } else {
      console.log("Codigo de error de postgre:", error.code);
      console.log("Mensaje de error:", error.message);
      res.status(500).json({ message: "Ocurrio un error al registrar usuarios", code: 500 });
    }
  }
};

const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const query = "SELECT * FROM users WHERE email = $1;";
    const values = [email];
    const { rows } = await pool.query(query, values);
    if (!rows.length) {
      return res.status(401).json({
        message: "Usuario o contraseña incorrectos",
        code: 401,
      });
    }
    const user = rows[0];
    //* Valida el password ingresado
    const verifyUser = bcrypt.compareSync(password, user.password_hash);
    if (!verifyUser) {
      return res.status(401).json({
        message: "Usuario o contraseña incorrectos",
        code: 401,
      });
    }
    //* Firmar token
    const token = jwt.sign(
      { userId: user.user_id, email: user.email, role: user.role },
      SECRET_KEY,
      { expiresIn: EXPIRE_TIME_TOKEN }
    );
    res.status(200).json({
      userId: user.user_id,
      name: user.name,
      email: user.email,
      role: user.role,
      token,
      result: {
      message: "Login exitoso, token generado correctamente",
      code: 200,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Ocurrió un error al iniciar sesión", code: 500 });
  }
};

module.exports = {
  getUser,
  createNewUser,
  userLogin,
};

const express = require("express");
const AuthController = require("../controllers/auth");

const api = express.Router();
api.post("/register", AuthController.register);

module.exports = api;
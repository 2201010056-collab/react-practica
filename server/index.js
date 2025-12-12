const mongoose = require("mongoose");
const { DB_USER, DB_PASSWORD, DB_HOST } = require("./constante");

const MONGO_URI = `mongodb+srv://${DB_USER}:${DB_PASSWORD}@${DB_HOST}/`;

console.log("Intentando conectar...");

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ ¡Conexión exitosa a MongoDB!"))
  .catch(err => {
      console.error("❌ Error de conexión:");
      console.error(err);
  });
const mongoose = require("mongoose");
const app = require("./app");
const { DB_USER, DB_PASSWORD, DB_HOST, IP_SERVER, API_VERSION } = require("./constante");

const PORT = process.env.PORT || 3977;
const MONGO_URI = `mongodb+srv://${DB_USER}:${DB_PASSWORD}@${DB_HOST}/`;

console.log("Intentando conectar a MongoDB...");

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("✅ ¡Conexión exitosa a MongoDB!");

    // El servidor solo arranca si la base de datos conectó correctamente
    app.listen(PORT, () => {
      console.log("##################################################");
      console.log("##### API REST - con Express #####");
      console.log("##################################################");
      console.log(`http://${IP_SERVER}:${PORT}/api/${API_VERSION}/`);
    });
  })
  .catch((err) => {
    console.error("❌ Error de conexión:");
    console.error(err);
  });
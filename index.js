const express = require("express");
const app = express();
app.use(express.json());
const mysql = require("mysql2");
const moragn = require("morgan");
const swaggerUi = require("swagger-ui-express");
const swaggerJSDoc = require("swagger-jsdoc");
const router = require("./router/transaction.router");
app.use(moragn("dev"));
const host ="localhost";
const port = 5013;


// swagger options
const swaggerOption = require("./swagger.json");
const swaggerSpec = swaggerJSDoc(swaggerOption);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// connecting database
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "puls@r1159",
  database: "rewardpointssystem",
});

db.connect((err) => {
  if (err) {
    console.error("Error connecting to the database:", err);
    return;
  }
  console.log("Connected to the MySQL database.");
});

app.use("/api",router)

app.listen(port, host, () => {
  console.log(`express server is running on http://${host}:${port}`);
});
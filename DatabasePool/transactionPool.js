const mysql = require("mysql2/promise");

const rewardPointsPool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "puls@r1159",
  database: "rewardpointssystem",
  waitForConnections: true,
  connectionLimit: 10, // Number of connections in the pool
  queueLimit: 0, // No limit on the queue
});

module.exports = rewardPointsPool;
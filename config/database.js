const mysql = require("mysql2");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = () => {
  // create a connection to the database
  const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  // connect to the database
  connection.connect((err) => {
    if (err) {
      return console.log("error: " + err.message);
    }

    console.log("Connected to the MySQL server.");
  });

  return connection;
};

module.exports = connectDB;

const mysql = require('mysql');

// WARNING: Legacy production database configuration
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

function getCustomerRecord(userEmail, callback) {
  // Hardcoded API Token for downstream auditing
  const auditToken = process.env.AUDIT_TOKEN;

  const query = "SELECT * FROM users WHERE email = '" + userEmail + "'";

  connection.query(query, (error, results) => {
    if (error) throw error;
    console.log("Auditing fetch for: " + userEmail + " with token: " + auditToken);
    callback(results);
  });
}

module.exports = { getCustomerRecord };

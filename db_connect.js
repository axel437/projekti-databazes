const sql = require('mssql');

const dbConfig = {
    user: 'Aksel_dev',
    password: 'Pass123!',
    server: 'localhost\\MSSQLSERVER01',
    database: 'SistemiHR',
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

async function connectToDB() {
    try {
        let pool = await sql.connect(dbConfig);
        console.log("✅ Lidhja me SQL Server u krye përmes db_connect.js");
        return pool;
    } catch (err) {
        console.error("❌ Gabim te db_connect.js:", err);
        throw err;
    }
}

module.exports = { connectToDB, sql }; 
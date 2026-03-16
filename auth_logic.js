const { connectToDB, sql } = require('./db_connect');

async function verifyLogin(username, password) {
    try {
        const pool = await connectToDB();
        
        // Query për të kontrolluar nëse ekziston ky person te tabela Punonjesit
        const result = await pool.request()
            .input('u', sql.VarChar, username)
            .input('p', sql.VarChar, password)
            .query('SELECT * FROM Punonjesit WHERE Emri = @u AND Fjalekalimi = @p');

        if (result.recordset.length > 0) {
            return { success: true, user: result.recordset[0] };
        } else {
            return { success: false, message: "Përdoruesi ose fjalëkalimi i gabuar!" };
        }
    } catch (err) {
        console.error("❌ Gabim në logjikën e autentikimit:", err);
        return { success: false, message: "Gabim në server!" };
    }
}

module.exports = { verifyLogin };
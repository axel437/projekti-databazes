const express = require('express');
const sql = require('mssql');
const cors = require('cors');
const app = express();
app.use(express.json());
app.use(cors());


const config = {
    user: 'Aksel_dev',
    password: 'Pass123!', 
    server: 'localhost\\MSSQLSERVER01', 
    database: 'SistemiHR',
    options: { 
        encrypt: false, 
        trustServerCertificate: true 
    }
};


// RRUGA E KRIJIMIT TE USERIT
app.post('/krijo-user', async (req, res) => {
    try{
let pool = await sql.connect(config);
await pool.request()
.input('username', sql.VarChar, req.body.username)
.input('password', sql.VarChar, req.body.password)
.input('roli', sql.VarChar, req.body.roli)
.execute('sp_KrijoAksesPerdoruesi');
    
   res.json({ message:"useri u krijua me sukses ne sql server"});
    }catch(err){
    console.error(err);
    res.status(500).json({error: err.message});
   }
});

app.listen(3001, () => {
    console.log('Serveri po dëgjon në portin 3001');
}).on('error', (err) => {
    console.error('Gabim në server:', err);
}
);

sql.connect(config).then(() => {
    console.log('Lidhja me SQL Server u krijua me sukses!');
}).catch(err => {
    console.error('Gabim në lidhjen me SQL Server:', err);
});
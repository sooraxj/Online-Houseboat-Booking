const { Client } = require('pg');

const client = new Client({
  user: 'postgres',
  host: 'localhost',
  database: 'OBHS',
  password: '1234',
  port: 5432,
});

module.exports = client;

client.connect();

// client.query(`select * from tbl_Customer where customer_id=$1`,[5],(err,res)=>{
//     if(!err){
//         console.log(res.rows);
//     }
//     client.end();
// })
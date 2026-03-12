const express = require('express');
const connect = require('./config/db');
const cors = require('cors');

const studentSchema = require('./models/studentModel');

const app = express();
app.use(express.json());
app.use(cors());

connect();
app.post('/students',async(req,res)=>{
    let body=req.body;
    const result=await studentSchema.create(body);
console.log(result);
    res.send(result);
});


app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
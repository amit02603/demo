const express =require("express");
const cors = require('cors')

const app = express();

app.use(cors());
app.use(express.json())

app.get('/',(req,res)=>{res.send('hello server')});

app.use('/api/users',require('./routes/userRoute'));
module.exports=app;
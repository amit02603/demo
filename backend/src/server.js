const app=require('./app');
const connectDB=require('./config/db')
const dotenv= require('dotenv');

dotenv.config();
connectDB();
const Port =process.env.PORT;

app.listen(Port,()=>{

console.log(`App is listening on ${Port}`);

});

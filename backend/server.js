const express = require ('express');
const dotnenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

dotnenv.config();
//connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/',(req, res)=>{
    res.send('Airbnb MERN API is running...');
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>{
    console.log('server running on http://localhost:${PORT}');
});
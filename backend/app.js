let dotenv = require('dotenv');
dotenv.config();
let cors = require('cors'); 
let express = require('express');
let app = express();
app.use(cors());

module.exports = app;
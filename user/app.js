
const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

const userRoutes = require('./routes/user.routes');
const connectDB = require('./db/db');
const cookieParser = require('cookie-parser');


connectDB();


const rabbitMq = require('./service/rabbit')
rabbitMq.connect();

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use('/', userRoutes);

module.exports = app;

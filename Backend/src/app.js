const express = require('express');
const authRoute = require('./routes/auth.route')
const createRoute = require('./routes/create.route')
const cookies = require('cookie-parser')

const app = express();

app.use(express.json());
app.use(cookies())

app.use("/auth",authRoute);
app.use("/auth",createRoute);

module.exports = app;

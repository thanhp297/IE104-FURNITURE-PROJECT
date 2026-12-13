
const express = require("express");
const backend = require("./backend/server");

const app = express();

app.disable("x-powered-by");
app.use(backend);

module.exports = app;

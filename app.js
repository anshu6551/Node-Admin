const express = require('express');
const ejs = require('ejs');

const app = express();

//configuration for ejs

app.set("view engine", "ejs");
app.set("views", "views");

//configuration for static files

app.use(express.static("public"));

//defining routes

const homeRoute = require('./app/router/homeRoute');
app.use(homeRoute);


const PORT = 2026;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
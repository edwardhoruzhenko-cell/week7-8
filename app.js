const express = require("express");
const path = require("node:path");
const profile = require("./profile.json");

const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use("/css", express.static(path.join(__dirname, "css")));
app.use("/images", express.static(path.join(__dirname, "images")));

app.get("/", (req, res) => {
    res.render("index", { profile });
});

app.get("/health", (req, res) => {
    res.sendStatus(200);
});

app.listen(port, "0.0.0.0", () => {
    console.log(`CV app listening on port ${port}`);
});

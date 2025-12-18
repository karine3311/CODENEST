const express = require("express");
const path = require("path");
const app = express();

app.use(express.static("public"));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "login.html"));
});

app.get("/product", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "product.html"));
});

app.get("/business", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "business.html"));
});

app.get("/security", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "security.html"));
});

// ------------------------------------
// FIX: "For programmers" now refreshes page
// ------------------------------------
app.get("/programmers", (req, res) => {
    res.redirect("/");
});

// Terms acceptance
app.post("/accept-terms", (req, res) => {
    res.redirect("/product");
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});

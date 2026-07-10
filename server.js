require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

const walletRoutes =
require("./routes/wallet");

const adminRoutes = require("./admin");

require("dotenv").config();

const mongoose = require("mongoose");

mongoose.connect(process.env.MONGODB_URI)
.then(() => {
    console.log("✅ MongoDB Connected");
})
.catch((err) => {
    console.error("❌ MongoDB Connection Error:", err);
});


app.use("/", adminRoutes);

app.use("/", walletRoutes);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname)));

app.set("index");

mongoose
.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const cookieParser = require("cookie-parser");

app.use(cookieParser());

app.use("/", require("./routes"));


app.get("/", (req, res) => {
    res.render("index");
});

const auth = require("./middleware");

app.get("/dashboard", auth, (req, res) => {
    res.render("dashboard");
});


app.use("/", require("./routes"));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});
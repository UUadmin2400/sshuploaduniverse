require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");

const PORT = process.env.PORT || 2400;
const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("MongoDB Error:", err.message || err));

const UserSchema = new mongoose.Schema({
username: String,
email: String,
password: String,
dspLinks: Object,
streamLinks: Object,
galaxy: { type: String, default: "Earth" },
coins: { type: Number, default: 100 }
});
const User = mongoose.model("User", UserSchema);

app.get("/api/status", (req, res) => res.json({ online: true }));

app.get("/", (req, res) => {
res.sendFile(path.join(__dirname, "public/index.html"));
});

app.listen(PORT, () => console.log("Backend Live on PORT:", PORT));

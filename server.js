import express from "express";
import _ from "lodash";
import jwt from "jsonwebtoken";

const app = express();
app.use(express.json());

// Sengaja ditulis langsung di kode (buruk!)
const SECRET_TOKEN = "rahasia_kampus_12345";

app.get("/", (req, res) => {
    res.json({ status: "OK", message: "Server awal berjalan" });
});

app.get("/error-test", (req, res) => {
    const token = jwt.sign({ user: "dosen" }, SECRET_TOKEN);
    throw new Error(`Simulasi crash dengan token: ${token}`);
});

app.listen(3000, () => {
    console.log("Server menyala di http://localhost:3000");
});
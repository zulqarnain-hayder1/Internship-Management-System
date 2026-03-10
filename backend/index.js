import express from "express";
import { Collection, connection } from "./db_config.js";
import cors from "cors";
import adminRoutes from "./admin.js"; 
import internRoutes from "./interns.js";
import { ObjectId } from "mongodb";

const app = express();

app.use(express.json());
app.use(cors());

// LOGIN
app.post("/login", async (req, res) => {
  try {
    const { email, password, role } = req.body;
    const db = await connection();
    const collection = db.collection(Collection);

    const user = await collection.findOne({ email:{ $regex: "^" + email + "$", $options: "i" } , password:{ $regex: "^" + password + "$", $options: "i" }, role:{ $regex: "^" + role + "$", $options: "i" } });

    if (user) {
      res.status(200).json({ message: "Login successful", success: true, user });
    } else {
      res.status(401).json({ message: "Invalid credentials", success: false });
    }
  } catch (err) {
    res.status(500).json({ message: "Error occurred", success: false, error: err.message });
  }
});

// REGISTER
app.post("/register", async (req, res) => {
  const { username, email, password, role } = req.body;

  if (!username || !email || !password || !role) {
    return res.status(400).json({ message: "All fields are required", success: false });
  }

  try {
    const db = await connection();
    const collection = db.collection(Collection);

    const insert_user = await collection.insertOne({ username, email, password, role });

    res.status(200).json({ message: "Register user successfully", success: true, insert_user });
  } catch (e) {
    console.log("error in register user", e);
    res.status(500).json({ message: "Server backend error", success: false });
  }
});

// USE ADMIN ROUTES UNDER /admin
app.use("/admin", adminRoutes);

app.use("/interns", internRoutes);


app.listen(2000, () => {
  console.log("Server running on http://localhost:2000");
});
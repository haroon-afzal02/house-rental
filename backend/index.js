import express from "express";
import connectDB from "./db.js";
import houseRoutes from "./routes/houseRoutes.js";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());    

// ✅ Middleware
app.use(express.json());

// ✅ Connect DB
connectDB();

// ✅ Routes
app.use("/api/houses", houseRoutes);

// ✅ Server listener
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

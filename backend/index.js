import cors from "cors";
import mongoose from "mongoose";
import dns from "dns";
import express from "express";
import "dotenv/config";
import authRoute from "./routes/authRoute.js"
import productRoutes from "./routes/productRoutes.js"


try {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
  console.log("Overrode Node DNS servers");
} catch (e) {
  console.log("Could not set DNS servers");
}

const app = express();

app.use(cors());
app.use(express.json());


app.use("/api/products", productRoutes);
app.use("/api/auth", authRoute)

const PORT = process.env.PORT;
const mongouri = process.env.MONGO_URI;


mongoose
  .connect(mongouri)
  .then(() => {
    console.log("database connected");
    app.listen(PORT, () => {
      console.log(`server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database connection error:", error.message || err);
    process.exit(1);
  });



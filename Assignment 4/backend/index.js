require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const usersRouter = require("./routes/users");
const postsRouter = require("./routes/posts");

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);
app.use(express.json());

// routes
app.use("/api/users", usersRouter);
app.use("/api/posts", postsRouter);

const PORT = process.env.PORT || 5000;

mongoose
  .connect(`${process.env.MONGO_URI}`)
  .then(() => {
    console.log("MongoDB Connected Successfully");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB Connection Error:", err.message);
    process.exit(1);
  });

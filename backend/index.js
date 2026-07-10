const express = require("express");
require("dotenv").config();

const mongoose = require("./db");
const { userRouter } = require("./routes/users.routes");
const { courseRoute } = require("./routes/courses.route");
const { videoRoute } = require("./routes/videos.route");

const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/users", userRouter);
app.use("/courses", courseRoute);
app.use("/videos", videoRoute);

// Regenerate JWT Token
app.get("/regenerateToken", (req, res) => {
  try {
    const rToken = req.headers.authorization?.split(" ")[1];

    if (!rToken) {
      return res.status(401).json({ msg: "Refresh Token Missing" });
    }

    const decoded = jwt.verify(rToken, "ARIVU");

    const token = jwt.sign(
      {
        userId: decoded.userId,
        user: decoded.user,
      },
      "arivu",
      {
        expiresIn: "7d",
      }
    );

    res.status(201).json({
      msg: "Token Created Successfully",
      token,
    });
  } catch (err) {
    res.status(401).json({
      msg: "Invalid Refresh Token",
    });
  }
});

// Home Route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to  Academia's Backend",
  });
});

// Server Port
const PORT = process.env.PORT || 5000;

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on PORT ${PORT}`);
});
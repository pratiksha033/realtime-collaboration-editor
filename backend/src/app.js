const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth/auth.routes");
const documentRoutes = require("./routes/document/document.routes");
const memberRoutes = require("./routes/document/member.routes");
const versionRoutes = require("./routes/document/version.routes");
const authMiddleware = require("./middlewares/auth.middleware");
const app = express();

app.use(cors());
app.use(express.json());


app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({
    message: "You accessed a protected route",
    user: req.user,
  });
});
app.get("/", (req, res) => {
  res.json({ message: "CollabSphere Backend Running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/documents", memberRoutes);
app.use("/api/documents", versionRoutes);
module.exports = app;
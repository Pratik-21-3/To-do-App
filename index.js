require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDatabase = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Parse JSON request bodies.
app.use(express.json({ limit: "10kb" }));
app.use(cors());

// Task API routes.
app.use("/api/tasks", taskRoutes);

// Handle routes that do not exist.
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Global error handler. Never expose internal error details to the client.
app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({ message: "Invalid JSON request body" });
  }

  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({ message: error.message });
  }

  console.error("Server error:", error);
  return res.status(500).json({ message: "Internal server error" });
});

async function startServer() {
  try {
    await connectDatabase();

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Unable to start server:", error);
    process.exit(1);
  }
}

startServer();
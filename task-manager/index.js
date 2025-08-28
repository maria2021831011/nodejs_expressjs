const express = require("express");
const app = express();
const PORT = 4010;

// Middleware to parse JSON body
app.use(express.json());

// Import task routes
const taskRoutes = require("./routes/tasks");
app.use("/tasks", taskRoutes);

// 404 handler for invalid routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

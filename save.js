const express = require("express");  // ✅ correct
const app = express();
const PORT = 4005;

app.get("/", (req, res) => {
  res.send("Hello, Express is working!");
});

app.listen(PORT, () => {
  console.log(`SERVER IS RUNNING AT http://localhost:${PORT}`);
});

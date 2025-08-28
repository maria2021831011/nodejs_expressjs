const express = require("express");
const multer = require("multer");
const path = require("path");
const app = express();
const PORT = 9000;

// storage setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const name = Date.now() + "-" + file.originalname;
    cb(null, name);
  },
});

const upload = multer({ storage: storage });

// routes
app.get("/register", (req, res) => {
  res.status(200).sendFile(__dirname + "/index.html");
});

app.post("/register", upload.single("image"), (req, res) => {
  console.log(req.file); // uploaded file details
  res.status(200).send("✅ File uploaded successfully!");
  // OR res.sendFile(__dirname + "/success.html");
});

app.get("/test", (req, res) => {
  res.status(200).send("test api");
});

app.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});

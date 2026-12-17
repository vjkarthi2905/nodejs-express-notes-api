const express = require("express");
const noteRoutes = require("./routes/noteRoutes");

const app = express();
const PORT = 3000;

// to read json data from request body
app.use(express.json());

// all notes routes start with /api/notes
app.use("/api/notes", noteRoutes);

app.listen(PORT, () => {
  console.log("Server is running on port " + PORT);
});

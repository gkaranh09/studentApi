require("dotenv").config();
const express = require("express");
const app = express();
const { connectMongoDb } = require("./connection");
const studentRouter = require("./routes/studentDataRoutes");
const PORT = process.env.PORT || 8000;
// console.log(process.env.MONGODB_URI);
connectMongoDb(process.env.MONGODB_URI);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// app.use("/Comp",);
app.get("/", (req, res) => {
  res.send("hello");
});
app.use("/Comp", studentRouter);

app.listen(PORT, () => {
  console.log(`Server Started At ${PORT}`);
});

import express from "express";

const app = express();
const port = process.env.PORT;

app.get("/", (req, res) => {
  res.json("Hello from Effective Mobile!");
});

app.listen(port, () => {
  console.log(`Server run in port ${port}`);
});

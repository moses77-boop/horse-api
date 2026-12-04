import express from "express";
import cors from "cors";
import { horses } from "./horses.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.static("public"));

app.get("/api/horses", (req, res) => {
  res.json({ data: horses, meta: { total: horses.length } });
});

app.get("/api/horses/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * horses.length);
  res.json(horses[randomIndex]);
});

app.get("/api/horses/:id", (req, res) => {
  const id = Number(req.params.id);
  const horse = horses.find((h) => h.id === id);

  if (!horse) {
    return res.status(404).json({
      error: {
        code: "not_found",
        message: `No horse with id ${req.params.id}.`,
      },
    });
  }

  res.json(horse);
});

app.use((req, res) => {
  res.status(404).json({
    error: {
      code: "not_found",
      message: "That endpoint does not exist.",
    },
  });
});

app.listen(PORT, () => {
  console.log(`Horse API running at https://localhost:${PORT}`);
});

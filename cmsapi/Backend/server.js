import express from "express";
import cors from "cors";

const app = express();


// ✅ Allow frontend origin
app.use(
  cors({
    origin: "http://localhost:3000"
  })
);

app.get("/api/ingestion-status", (req, res) => {
  res.json({
    status: "running",
    lastRun: new Date().toISOString()
  });
});

app.listen(4000, () => {
  console.log("🚀 Backend server running on http://localhost:4000");
});

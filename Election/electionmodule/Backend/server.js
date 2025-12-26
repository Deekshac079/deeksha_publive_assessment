const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

// ✅ CREATE EXPRESS APP FIRST
const app = express();

// ✅ MIDDLEWARE
app.use(cors());
app.use(express.json());

// ✅ HELPER FUNCTION TO READ JSON FILES
function readJSON(fileName) {
  const filePath = path.join(__dirname, "data", fileName);
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

// ✅ LIVE ELECTION RESULTS API
app.get("/api/elections/live-results", (req, res) => {
  try {
    const elections = readJSON("elections.json");
    const currentResults = readJSON("results.json");
    const previousResults = readJSON("previousResults.json");

    const parties = currentResults.map((curr) => {
      const prev =
        previousResults.find(p => p.party === curr.party)?.seats || 0;

      return {
        party: curr.party,
        previousSeats: prev,
        currentSeats: curr.seats,
        change: curr.seats - prev
      };
    });

    res.json({
      electionName: elections[0].name,
      totalSeats: elections[0].totalSeats,
      majority: elections[0].majority,
      lastUpdated: new Date().toLocaleTimeString(),
      parties
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "API failed" });
  }
});



// ✅ START SERVER
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});

const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const election = require("./data/elections.json");
const constituencies = require("./data/constituencies.json");
const parties = require("./data/parties.json");
const candidates = require("./data/candidates.json");
const results = require("./data/results.json");

app.get("/api/election/results", (req, res) => {
  console.log("🔄 Live polling request received");

  // simulate live vote updates
  results.forEach(r => {
    r.votes += Math.floor(Math.random() * 500);
  });

  const response = {
    election,
    updatedAt: new Date().toISOString(),
    constituencies: constituencies.map(consti => ({
      ...consti,
      candidates: candidates
        .filter(c => c.constituencyId === consti.id)
        .map(c => {
            const result = results.find(r => r.candidateId === c.id);
            const party = parties.find(p => p.id === c.partyId);

            return {
            ...c,
            party: party || {
                name: "Independent",
                color: "#999"
            },
            result
            };
        })
    }))
  };

  res.json(response);
});
app.listen(4000, () => {
  console.log("✅ CMS API running at http://localhost:4000");
});

import { useEffect, useState, useRef } from "react";
import "./App.css";

function App() {
  const [data, setData] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const intervalRef = useRef(null);

  const fetchResults = async () => {
    try {
      setRefreshing(true);
      const res = await fetch("http://localhost:4000/api/election/results");
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error("API error", err);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchResults(); // initial load

    intervalRef.current = setInterval(() => {
      fetchResults();
    }, 5000); // 🔴 AUTO REFRESH EVERY 5 SECONDS

    return () => clearInterval(intervalRef.current);
  }, []);

  if (!data) return <p>Loading election results...</p>;

  // Party-wise aggregation
  const partyStats = {};
  data.constituencies.forEach(c => {
    c.candidates.forEach(cd => {
      const name = cd.party?.name || "Independent";
      const color = cd.party?.color || "#999";
      if (!partyStats[name]) {
        partyStats[name] = {
          party: name,
          color: color,
          votes: 0,
          lastVotes: 0
        };
      }
partyStats[name].votes += cd.result.votes || 0;
partyStats[name].lastVotes += cd.result.lastElectionVotes || 0;
    });
  });

  const partyArray = Object.values(partyStats);
  const winner = partyArray.reduce((a, b) =>
    a.votes > b.votes ? a : b
  );

  return (
    <div className="container">
      <h1>{data.election.name} {data.election.year}</h1>

      <div className="status-bar">
        <span className="live-dot"></span>
        LIVE UPDATES
        {refreshing && <span className="refreshing">Refreshing…</span>}
      </div>

      <p className="updated">
        Last updated: {new Date(data.updatedAt).toLocaleTimeString()}
      </p>

      <div className="winner" style={{ borderColor: winner.color }}>
        🏆 Winning Party:
        <b style={{ color: winner.color }}> {winner.party}</b>
      </div>

      <table>
        <thead>
          <tr>
            <th>Party</th>
            <th>Votes (2024)</th>
            <th>Votes (2019)</th>
            <th>Change</th>
          </tr>
        </thead>
        <tbody>
          {partyArray.map(({ party, color, votes, lastVotes }) => {
            const diff = votes - lastVotes;

            return (
              <tr key={party}>
                <td style={{ color }}>{party}</td>
                <td>{votes}</td>
                <td>{lastVotes}</td>
                <td className={diff >= 0 ? "up" : "down"}>
                  {diff}
                </td>
              </tr>
            );
          })}
        </tbody>

      </table>
    </div>
  );
}

export default App;

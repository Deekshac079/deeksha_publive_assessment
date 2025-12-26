import { useEffect, useState } from "react";
import { fetchLiveResults } from "../services/electionApi";
import "./ElectionResultPage.css";

export default function ElectionResultPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      const res = await fetchLiveResults();
      setData(res);
    };

    loadData();
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!data) return <h2>Loading results...</h2>;

    const parties = (data.parties || data.results || []).map(p => ({
      party: p.party,
      previousSeats: p.previousSeats ?? 0,
      currentSeats: p.currentSeats ?? p.seats ?? 0,
      change:
        p.change ??
        ((p.seats ?? 0) - (p.previousSeats ?? 0))
    }));

  return (
    <div className="election-container">
      <h1 className="election-title">{data.electionName}</h1>
      <p className="election-subtitle">
        Total seats {data.totalSeats} – Majority {data.majority}
      </p>

      <table className="result-table">
        <thead>
          <tr>
            <th>Alliance</th>
            <th>Previous</th>
            <th>Current</th>
            <th>Change</th>
          </tr>
        </thead>

        <tbody>
          {parties.map((party) => (
            <tr key={party.party || Math.random()}>
              <td
                className={`party-cell ${
                  party.party ? party.party.toLowerCase() : "unknown"
                }`}
              >
                {party.party || "Unknown"}
              </td>

              <td>{party.previousSeats ?? "-"}</td>

              <td className="current">
                {party.currentSeats ?? party.seats ?? 0}
              </td>

              <td
                className={
                  party.change > 0
                    ? "positive"
                    : party.change < 0
                    ? "negative"
                    : ""
                }
              >
                {party.change ?? "-"}
              </td>
            </tr>
          ))}
        </tbody>


      </table>
    </div>
  );
}

import { useEffect, useState } from "react";
import { getLivePartyResults } from "../data/electionLiveData";

export default function ElectionResultPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchResults = () => {
      setData(getLivePartyResults());
    };

    fetchResults(); // initial load
    const interval = setInterval(fetchResults, 5000); // live update every 5 sec

    return () => clearInterval(interval);
  }, []);

  if (!data) return <h2>Loading results...</h2>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      
      {/* HEADER */}
      <h1 style={{ color: "#8B0000" }}>{data.electionName}</h1>
      <p>
        <strong>Total Seats:</strong> {data.totalSeats} &nbsp; | &nbsp;
        <strong>Majority:</strong> {data.majority}
      </p>
      <p style={{ fontSize: "12px" }}>
        Last Updated: {data.lastUpdated}
      </p>

      {/* RESULT TABLE */}
      <table width="100%" cellPadding="12" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <th align="left">Alliance</th>
            <th>2018</th>
            <th>2023</th>
            <th>Change</th>
          </tr>
        </thead>

        <tbody>
          {data.parties.map((party) => {
            const change = party.seats2023 - party.seats2018;

            return (
              <tr key={party.party} style={{ borderBottom: "1px solid #ddd" }}>
                <td style={{ background: party.color, color: "#fff" }}>
                  {party.party}
                </td>
                <td align="center">{party.seats2018}</td>
                <td align="center">
                  <strong>{party.seats2023}</strong>
                </td>
                <td align="center">
                  {change > 0 ? `+${change}` : change}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

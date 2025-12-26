export function getLivePartyResults() {
  return {
    electionName: "Assembly Election 2025",
    totalSeats: 224,
    majority: 113,
    lastUpdated: new Date().toLocaleTimeString(),

    parties: [
      {
        party: "BJP",
        color: "#F4A641",
        seats2021: 104,
        seats2025: Math.floor(95 + Math.random() * 10)
        // fetch("https://cms-api/news/elections/karnataka")
        // .then(res => res.json())
        // .then(setData)
      },
      {
        party: "Congress",
        color: "#8EC9E8",
        seats2021: 80,
        seats2025: Math.floor(120 + Math.random() * 10)
      },
      {
        party: "JD(S)",
        color: "#2E7D32",
        seats2021: 37,
        seats2025: Math.floor(15 + Math.random() * 5)
      },
      {
        party: "Others",
        color: "#7B241C",
        seats2021: 3,
        seats2025: Math.floor(1 + Math.random() * 3)
      }
    ]
  };
}

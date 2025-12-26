// This simulates CMS / backend election feed

export function getLiveElectionData() {
  return {
    electionName: "Indian General Election 2024",
    lastUpdated: new Date().toLocaleTimeString(),
    results: [
      {
        candidateId: "cand_1",
        candidateName: "Narendra Modi",
        party: "BJP",
        votes: Math.floor(520000 + Math.random() * 5000),
      },
      {
        candidateId: "cand_2",
        candidateName: "Opponent Candidate",
        party: "Congress",
        votes: Math.floor(480000 + Math.random() * 5000),
      }
    ]
  };
}

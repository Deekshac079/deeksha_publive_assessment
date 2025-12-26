import { Link } from "react-router-dom";
import { elections } from "../data/electionLiveData";

export default function ElectionList() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Election List</h1>

      <ul>
        {elections.map((election) => (
          <li key={election.id}>
            <Link to={`/elections/${election.id}`}>
              {election.name} ({election.year})
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
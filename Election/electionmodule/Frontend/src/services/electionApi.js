export async function fetchLiveResults() {
  const res = await fetch(
    "http://localhost:5000/api/elections/live-results"
  );
  return res.json();
}

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import ElectionResultPage from "./pages/ElectionResultPage";


function App() {
  useEffect(() => {
    fetch("http://localhost:4000/api/ingestion-status")
      .then((res) => res.json())
      .then((data) => console.log("Ingestion status:", data))
      .catch((err) => console.error("API error:", err));
  }, []);

  return (
    <BrowserRouter>
      <Routes>
         <Route path="/" element={<div>Home Page</div>} />
        <Route path="/elections/results" element={<ElectionResultPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

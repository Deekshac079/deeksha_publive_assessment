import { BrowserRouter, Routes, Route } from "react-router-dom";
import ElectionResultPage from "./pages/ElectionResultPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/elections/results"
          element={<ElectionResultPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

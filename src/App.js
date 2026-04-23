import { Routes, Route } from "react-router-dom";
import SignupPage from "./SignupPage";
import Dashboard from "./Dashboard";
import LandingPage from "./LandingPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<SignupPage />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/home" element={<LandingPage />} />
    </Routes>
  );
}

export default App;
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import VoterLogin from "./pages/VoterLogin";
import Register from "./pages/Register";
import VoterDashboard from "./pages/VoterDashboard";
import AdminLogin from "./pages/AdminLogin";
import LoginSelect from "./pages/LoginSelect";
import AdminDashboard from "./pages/AdminDashboard";


function App() {
  return (
  
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/VoterLogin" element={<VoterLogin />} />
        <Route path="/register" element={<Register />} />
        <Route path="/voterdashboard" element={<VoterDashboard />} />
        <Route path="/LoginSelect" element={<LoginSelect />} />
        <Route path="/AdminLogin" element={<AdminLogin />} />
        <Route path="/Admindashboard" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;

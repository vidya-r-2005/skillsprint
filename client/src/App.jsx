import { BrowserRouter, Routes, Route } from "react-router-dom";

import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import GoalWizard from "./pages/GoalWizard";
import GoalWorkspace from "./pages/GoalWorkspace";
import ProfileSetup from "./pages/ProfileSetup";
import Landing from "./pages/Landing";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/goal-wizard" element={<GoalWizard />} />
        <Route path="/goal/:id" element={<GoalWorkspace />} />
        <Route path="/profile-setup" element={<ProfileSetup />} />
        <Route path="/landing" element={<Landing />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
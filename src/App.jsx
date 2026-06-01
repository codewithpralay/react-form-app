import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NewRegistration from "./component/NewRegistration";
import LoginForm from "./component/LoginForm";
import Dashboard from "./component/Dashboard";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<NewRegistration />} />
        <Route path="/register" element={<NewRegistration />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;

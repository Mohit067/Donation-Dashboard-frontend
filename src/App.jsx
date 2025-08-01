import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Login from './components/Login';
import InternDashboard from './components/InternDashboard';
import Leaderboard from './components/Leaderboard';

function App() {
  return (
    <Router>
      <nav className="bg-blue-600 p-4 text-white flex justify-between items-center">
        <h1 className="text-xl font-semibold">Intern Portal</h1>
        <div className="space-x-4">
          <Link to="/" className="hover:underline">
            Login
          </Link>
          <span>|</span>
          <Link to="/dashboard" className="hover:underline">
            Intern Dashboard
          </Link>
          <span>|</span>
          <Link to="/leaderboard" className="hover:underline">
            leaderboard
          </Link>
        </div>
      </nav>
    <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<InternDashboard />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
      </Routes>
    </Router>
  );
}

export default App;
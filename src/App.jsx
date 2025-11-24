import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import ControlPanel from "./pages/ControlPanel";
import Reports from "./pages/Reports";
import UserManagement from "./pages/UserManagement";

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-gray-100">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-md p-5">
          <h2 className="text-2xl font-bold mb-6 text-green-600">🌱 SIH Rover</h2>
          <nav className="flex flex-col space-y-4">
            <Link to="/" className="hover:text-green-500">📊 Dashboard</Link>
            <Link to="/control" className="hover:text-green-500">🕹️ Control Panel</Link>
            <Link to="/reports" className="hover:text-green-500">📑 Reports</Link>
            <Link to="/users" className="hover:text-green-500">👤 User Management</Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/control" element={<ControlPanel />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/users" element={<UserManagement />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

import { Link } from "react-router-dom";
import "../styles/sidebar.css";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h2 className="logo">CloudFlow</h2>

      <nav>
        <Link to="/dashboard">📊 Dashboard</Link>
        <Link to="/customers">👥 Customers</Link>
        <Link to="/leads">🎯 Leads</Link>
        <Link to="/deals">💼 Deals</Link>
        <Link to="/reports">📈 Reports</Link>
        <Link to="/settings">⚙️ Settings</Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
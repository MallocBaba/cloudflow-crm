import React from "react";
import Sidebar from "../components/Sidebar";
import "../styles/dashboard.css";

const Dashboard = () => {
  return (
    <>
      <Sidebar />
      <div className="dashboard">
        <h1>CRM Dashboard</h1>

        <div className="cards">
          <div className="card">
            <h3>Total Customers</h3>
            <p>120</p>
          </div>

          <div className="card">
            <h3>Total Leads</h3>
            <p>45</p>
          </div>

          <div className="card">
            <h3>Total Revenue</h3>
            <p>$12,500</p>
          </div>

          <div className="card">
            <h3>Active Deals</h3>
            <p>18</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;

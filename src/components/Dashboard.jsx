import React from 'react';
import InternDashboard from './InternDashboard';
import Leaderboard from './Leaderboard';

const Dashboard = () => {
  return (
    <div className="bg-gray-900 min-h-screen text-white p-8 font-sans">
      <div className="max-w-3xl mx-auto">
        <InternDashboard />
        <Leaderboard />
      </div>
    </div>
  );
};

export default Dashboard;

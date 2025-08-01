import React, { useEffect, useState } from 'react';
import axios from 'axios';

const InternDashboard = () => {
  const [internData, setInternData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('https://donation-dashboard-backend-1.onrender.com/api/dashboard')
      .then((res) => setInternData(res.data))
      .catch((err) => {
        console.error(err);
        setError("Failed to load intern data.");
      });
  }, []);

  if (error) {
    return <div className="text-red-400">{error}</div>;
  }

  if (!internData) {
    return <div className="text-white animate-pulse">Loading Intern Dashboard...</div>;
  }

  return (
  <div className="w-full bg-gray-800 rounded-2xl shadow-lg p-8 mb-8 border-t-4 border-blue-500">
    <h2 className="text-3xl font-bold mb-6 text-center text-blue-400">Intern Dashboard</h2>

    <div className="flex flex-col items-center text-lg text-white space-y-3">
      <p>
        <span className="font-semibold">Intern Name:</span>{' '}
        <span>{internData.internName}</span>
      </p>
      <p>
        <span className="font-semibold">Referral Code:</span>{' '}
        <span className="font-mono bg-gray-700 px-3 py-1 rounded-md">
          {internData.referralCode}
        </span>
      </p>
      <p>
        <span className="font-semibold">Total Donations Raised:</span>{' '}
        <span className="font-bold text-green-400">
          ${internData.totalDonationsRaised}
        </span>
      </p>
    </div>

    <hr className="my-8 border-gray-600" />

    <h3 className="text-2xl font-semibold text-center text-blue-300 mb-4">Rewards / Unlockables</h3>
    <ul className="flex flex-col items-center space-y-2">
      {internData.rewards.map((reward, index) => (
        <li key={index} className="flex items-center text-white text-base">
          <span className={`w-3 h-3 rounded-full mr-3 ${reward.unlocked ? 'bg-yellow-500' : 'bg-gray-500'}`}></span>
          <span>
            {reward.name} — <span className="font-semibold">{reward.unlocked ? 'Unlocked' : 'Locked'}</span>
          </span>
        </li>
      ))}
    </ul>
  </div>
);

};

export default InternDashboard;

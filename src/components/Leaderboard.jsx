import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaTrophy, FaUserCircle } from 'react-icons/fa';

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('https://donation-dashboard-backend-1.onrender.com/api/leaderboard')
      .then((res) => setLeaderboard(res.data))
      .catch((err) => {
        console.error(err);
        setError("Failed to load leaderboard.");
      });
  }, []);

  if (error) {
    return <div className="text-red-400">{error}</div>;
  }

  if (leaderboard.length === 0) {
    return <div className="text-white animate-pulse">Loading Leaderboard...</div>;
  }

  return (
    <div className="bg-gray-800 rounded-2xl shadow-lg p-6">
      <h2 className="text-4xl font-extrabold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
        <FaTrophy className="inline-block mr-3" />
        Leaderboard
      </h2>
      <ul className="space-y-4">
        {leaderboard.map((user, index) => (
          <li
            key={index}
            className={`flex items-center p-4 rounded-xl shadow-md transition-transform duration-300 transform hover:scale-105 ${
              index === 0
                ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 font-bold text-lg'
                : index === 1
                ? 'bg-gradient-to-r from-gray-400 to-gray-500 text-gray-900'
                : index === 2
                ? 'bg-gradient-to-r from-yellow-800 to-yellow-900 text-white'
                : 'bg-gray-700 text-gray-200'
            }`}
          >
            <div className="text-xl font-bold w-12 text-center mr-4">
              #{index + 1}
            </div>
            <div className="flex-grow flex items-center">
              <FaUserCircle className="text-3xl mr-4" />
              <span className="text-2xl">{user.name}</span>
            </div>
            <div className="text-xl font-semibold">
              ${user.donations.toLocaleString()}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Leaderboard;

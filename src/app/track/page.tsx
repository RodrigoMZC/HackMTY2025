'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function TrackWork() {
  const [boxesPacked, setBoxesPacked] = useState('');
  const [timeSpent, setTimeSpent] = useState('');

  const handleLogTask = () => {
    if (boxesPacked && timeSpent) {
      // Aquí iría la lógica para enviar los datos
      alert(`Logged: ${boxesPacked} boxes in ${timeSpent} minutes`);
      setBoxesPacked('');
      setTimeSpent('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-red-500 rounded text-white flex items-center justify-center text-sm font-bold">
                  📦
                </div>
                <span className="text-xl font-bold text-red-600">PackagePro</span>
              </div>
              
              <div className="flex space-x-1">
                <Link href="/dashboard" className="text-gray-600 hover:text-red-500 px-4 py-2 rounded-lg flex items-center space-x-2">
                  <span>📊</span>
                  <span>Dashboard</span>
                </Link>
                <Link href="/track" className="bg-red-500 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
                  <span>📦</span>
                  <span>Track Work</span>
                </Link>
                <Link href="/achievements" className="text-gray-600 hover:text-red-500 px-4 py-2 rounded-lg flex items-center space-x-2">
                  <span>🏆</span>
                  <span>Achievements</span>
                </Link>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <div className="text-sm font-medium text-gray-900">John Doe</div>
                <div className="text-sm text-gray-500">Employee</div>
              </div>
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">
                JD
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6">
          <span>←</span>
          <span>Back</span>
        </button>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Task Tracking</h1>
          <p className="text-gray-600">Log your work and monitor your progress</p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Log Your Work */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-red-600 mb-2">Log Your Work</h2>
            <p className="text-gray-600 mb-6">Track your packaging progress and earn points</p>
            
            <div className="space-y-6">
              {/* Boxes Packed Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Boxes Packed
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-500">📦</span>
                  </div>
                  <input
                    type="number"
                    value={boxesPacked}
                    onChange={(e) => setBoxesPacked(e.target.value)}
                    placeholder="Enter number of boxes"
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-red-500 focus:border-red-500"
                  />
                </div>
              </div>

              {/* Time Spent Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Time Spent (minutes)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-500">⏰</span>
                  </div>
                  <input
                    type="number"
                    value={timeSpent}
                    onChange={(e) => setTimeSpent(e.target.value)}
                    placeholder="Enter time in minutes"
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-red-500 focus:border-red-500"
                  />
                </div>
              </div>

              {/* Log Task Button */}
              <button
                onClick={handleLogTask}
                className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-4 rounded-md transition-colors"
              >
                Log Task
              </button>
            </div>
          </div>

          {/* Recent Tasks */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Recent Tasks</h2>
            <p className="text-gray-600 mb-6">Your latest packaging activities</p>
            
            <div className="h-64 flex items-center justify-center text-gray-500">
              <div className="text-center">
                <div className="text-4xl mb-2">📦</div>
                <p>No tasks logged yet. Start tracking your work above!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
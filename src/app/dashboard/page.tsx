'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Stats {
  totalBoxes: number;
  totalTime: string;
  averageEfficiency: number;
  level: number;
  points: number;
  employee: {
    name: string;
  } | null;
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats>({
    totalBoxes: 0,
    totalTime: '0h 0m',
    averageEfficiency: 0.0,
    level: 3,
    points: 1250,
    employee: { name: 'John Doe' }
  });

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
                <Link href="/dashboard" className="bg-red-500 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
                  <span>📊</span>
                  <span>Dashboard</span>
                </Link>
                <Link href="/track" className="text-gray-600 hover:text-red-500 px-4 py-2 rounded-lg flex items-center space-x-2">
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
                <div className="text-sm font-medium text-gray-900">{stats.employee?.name}</div>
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
        {/* Welcome Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {stats.employee?.name}!</h1>
            <p className="text-gray-600">Track your progress and improve your performance</p>
          </div>
          <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2">
            <span>+</span>
            <span>Log Task</span>
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Boxes Packed */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Boxes Packed</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalBoxes}</p>
                <p className="text-sm text-gray-500 mt-1">All time</p>
              </div>
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <span className="text-red-500 text-xl">📦</span>
              </div>
            </div>
          </div>

          {/* Total Time */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Time</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalTime}</p>
                <p className="text-sm text-gray-500 mt-1">All time</p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-blue-500 text-xl">⏰</span>
              </div>
            </div>
          </div>

          {/* Average Efficiency */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Average Efficiency</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.averageEfficiency}</p>
                <p className="text-sm text-gray-500 mt-1">boxes per hour</p>
                <p className="text-xs text-red-500 mt-1">+0% vs previous</p>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-green-500 text-xl">📈</span>
              </div>
            </div>
          </div>

          {/* Level */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Level</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.level}</p>
                <p className="text-sm text-gray-500 mt-1">{stats.points} points</p>
              </div>
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <span className="text-yellow-500 text-xl">🏆</span>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Performance Trend */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Performance Trend</h3>
            <p className="text-sm text-gray-600 mb-6">Your efficiency over time</p>
            
            <div className="h-64 flex items-center justify-center text-gray-500">
              <div className="text-center">
                <div className="text-4xl mb-2">📊</div>
                <p>No data available yet. Start logging tasks to see your performance trend.</p>
              </div>
            </div>
          </div>

          {/* Feedback & Tips */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Feedback & Tips</h3>
            <p className="text-sm text-gray-600 mb-6">Performance insights and suggestions</p>
            
            <div className="h-64 flex items-center justify-center text-gray-500">
              <div className="text-center">
                <div className="text-4xl mb-2">💡</div>
                <p>No feedback yet. Keep up the good work!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
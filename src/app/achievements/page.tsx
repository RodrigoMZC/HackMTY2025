'use client';

import Link from 'next/link';

export default function Achievements() {
  const currentLevel = 3;
  const currentPoints = 1250;
  const pointsToNext = 750;

  const badges = [
    {
      name: 'First Day',
      description: 'Completed your first shift',
      icon: '🎯',
      earned: false
    },
    {
      name: 'Speed Demon',
      description: 'Packed 50+ boxes in one hour',
      icon: '⚡',
      earned: false
    },
    {
      name: 'Century Club',
      description: 'Packed 100 boxes in a single day',
      icon: '💯',
      earned: false
    },
    {
      name: 'Consistency King',
      description: 'Maintained steady performance for 7 days',
      icon: '👑',
      earned: false
    },
    {
      name: 'Efficiency Expert',
      description: 'Achieved 95%+ efficiency rating',
      icon: '🎓',
      earned: false
    },
    {
      name: 'Team Player',
      description: 'Helped train a new employee',
      icon: '🤝',
      earned: false
    }
  ];

  const leaderboard = [
    {
      name: 'Jane Smith',
      level: 5,
      points: 2500,
      position: 1
    },
    {
      name: 'John Doe',
      level: 3,
      points: 1250,
      position: 2,
      isCurrentUser: true
    }
  ];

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
                <Link href="/track" className="text-gray-600 hover:text-red-500 px-4 py-2 rounded-lg flex items-center space-x-2">
                  <span>📦</span>
                  <span>Track Work</span>
                </Link>
                <Link href="/achievements" className="bg-red-500 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Achievements</h1>
          <p className="text-gray-600">Track your progress and compete with your team</p>
        </div>

        {/* Level Progress */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <span className="text-2xl">🏆</span>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Level {currentLevel}</h2>
              <p className="text-gray-600">{pointsToNext} points until next level</p>
            </div>
          </div>
          
          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Progress</span>
              <span>{currentPoints} points</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-red-500 h-3 rounded-full" 
                style={{ width: `${(currentPoints / (currentPoints + pointsToNext)) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">Level Benefits</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Unlock exclusive badges and achievements</li>
              <li>• Gain recognition on the leaderboard</li>
              <li>• Qualify for performance bonuses</li>
            </ul>
          </div>
        </div>

        {/* Badges Section */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <span className="text-xl">🏆</span>
            <h2 className="text-xl font-semibold text-gray-900">Badges</h2>
          </div>
          <p className="text-gray-600 mb-6">0 of {badges.length} earned</p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {badges.map((badge, index) => (
              <div key={index} className="text-center p-4 border rounded-lg bg-gray-50">
                <div className="text-3xl mb-2 grayscale opacity-50">{badge.icon}</div>
                <h3 className="font-medium text-gray-900 text-sm mb-1">{badge.name}</h3>
                <p className="text-xs text-gray-600">{badge.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Leaderboard</h2>
          <p className="text-gray-600 mb-6">Top performers this month</p>
          
          <div className="space-y-3">
            {leaderboard.map((user, index) => (
              <div 
                key={index} 
                className={`flex items-center justify-between p-4 rounded-lg ${
                  user.isCurrentUser ? 'bg-red-50 border-2 border-red-200' : 'bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    {user.position === 1 && <span className="text-xl">🥇</span>}
                    {user.position === 2 && <span className="text-xl">🥈</span>}
                    {user.position > 2 && <span className="text-lg font-bold text-gray-600">#{user.position}</span>}
                  </div>
                  <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">
                      {user.name} {user.isCurrentUser && <span className="text-red-500">(You)</span>}
                    </div>
                    <div className="text-sm text-gray-600">Level {user.level}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-900">{user.points}</div>
                  <div className="text-sm text-gray-600">points</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
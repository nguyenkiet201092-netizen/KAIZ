'use client';

import { useEffect, useState } from 'react';

interface PlatformStats {
  name: string;
  streams: number;
  earnings: number;
  percentage: number;
}

export default function AnalyticsPage() {
  const [totalStreams, setTotalStreams] = useState(0);
  const [totalEarnings, setTotalEarnings] = useState(0);
  const [platformStats, setPlatformStats] = useState<PlatformStats[]>([]);

  useEffect(() => {
    const savedReleases = localStorage.getItem('releases');
    if (savedReleases) {
      const releases = JSON.parse(savedReleases);
      const streams = releases.reduce((sum: number, r: any) => sum + r.streams, 0);
      const earnings = releases.reduce((sum: number, r: any) => sum + r.earnings, 0);
      
      setTotalStreams(streams);
      setTotalEarnings(earnings);

      const platforms: PlatformStats[] = [
        { name: 'Spotify', streams: Math.floor(streams * 0.45), earnings: earnings * 0.45, percentage: 45 },
        { name: 'Apple Music', streams: Math.floor(streams * 0.25), earnings: earnings * 0.25, percentage: 25 },
        { name: 'YouTube Music', streams: Math.floor(streams * 0.15), earnings: earnings * 0.15, percentage: 15 },
        { name: 'TikTok', streams: Math.floor(streams * 0.10), earnings: earnings * 0.10, percentage: 10 },
        { name: 'Others', streams: Math.floor(streams * 0.05), earnings: earnings * 0.05, percentage: 5 },
      ];
      setPlatformStats(platforms);
    }
  }, []);

  const monthlyData = [
    { month: 'Jan', streams: 12500, earnings: 52.13 },
    { month: 'Feb', streams: 15800, earnings: 65.92 },
    { month: 'Mar', streams: 18200, earnings: 75.93 },
    { month: 'Apr', streams: 22100, earnings: 92.22 },
    { month: 'May', streams: 28500, earnings: 118.88 },
    { month: 'Jun', streams: 35200, earnings: 146.83 },
  ];

  const maxStreams = Math.max(...monthlyData.map(d => d.streams));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Analytics & Earnings</h1>
        <p className="text-gray-400">Track your performance across all platforms</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
          <div className="text-gray-400 text-sm mb-2">Total Streams</div>
          <div className="text-3xl font-bold text-white">{totalStreams.toLocaleString()}</div>
          <div className="text-green-400 text-sm mt-2">↑ 23% from last month</div>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
          <div className="text-gray-400 text-sm mb-2">Total Earnings</div>
          <div className="text-3xl font-bold text-purple-400">${totalEarnings.toFixed(2)}</div>
          <div className="text-green-400 text-sm mt-2">↑ 18% from last month</div>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
          <div className="text-gray-400 text-sm mb-2">Avg. Per Stream</div>
          <div className="text-3xl font-bold text-white">
            ${totalStreams > 0 ? (totalEarnings / totalStreams).toFixed(4) : '0.0000'}
          </div>
          <div className="text-gray-400 text-sm mt-2">Industry average</div>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
          <div className="text-gray-400 text-sm mb-2">Active Listeners</div>
          <div className="text-3xl font-bold text-white">{Math.floor(totalStreams / 15).toLocaleString()}</div>
          <div className="text-green-400 text-sm mt-2">↑ 31% from last month</div>
        </div>
      </div>

      {/* Monthly Streams Chart */}
      <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
        <h2 className="text-xl font-bold text-white mb-6">Monthly Streams</h2>
        <div className="space-y-4">
          {monthlyData.map((data) => (
            <div key={data.month} className="flex items-center gap-4">
              <div className="w-12 text-gray-400 text-sm">{data.month}</div>
              <div className="flex-1">
                <div className="bg-gray-900 rounded-full h-8 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-purple-600 to-pink-600 h-full flex items-center justify-end pr-4"
                    style={{ width: `${(data.streams / maxStreams) * 100}%` }}
                  >
                    <span className="text-white text-sm font-semibold">
                      {data.streams.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
              <div className="w-24 text-right text-gray-400 text-sm">
                ${data.earnings.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Platform Breakdown */}
      <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
        <h2 className="text-xl font-bold text-white mb-6">Platform Breakdown</h2>
        <div className="space-y-4">
          {platformStats.map((platform) => (
            <div key={platform.name} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-white font-semibold">{platform.name}</span>
                <span className="text-gray-400">{platform.percentage}%</span>
              </div>
              <div className="bg-gray-900 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-purple-600 h-full"
                  style={{ width: `${platform.percentage}%` }}
                />
              </div>
              <div className="flex justify-between text-sm text-gray-400">
                <span>{platform.streams.toLocaleString()} streams</span>
                <span>${platform.earnings.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Performing Tracks */}
      <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
        <h2 className="text-xl font-bold text-white mb-6">Top Performing Tracks</h2>
        <div className="space-y-4">
          {[
            { rank: 1, title: 'Summer Vibes', streams: 125430, earnings: 523.45 },
            { rank: 2, title: 'Midnight Dreams', streams: 89234, earnings: 372.15 },
            { rank: 3, title: 'Urban Flow', streams: 45678, earnings: 190.53 },
          ].map((track) => (
            <div
              key={track.rank}
              className="flex items-center justify-between p-4 bg-gray-900 rounded-lg"
            >
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                  {track.rank}
                </div>
                <div>
                  <h3 className="text-white font-semibold">{track.title}</h3>
                  <p className="text-gray-400 text-sm">{track.streams.toLocaleString()} streams</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-white font-semibold">${track.earnings.toFixed(2)}</div>
                <div className="text-gray-400 text-sm">earned</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Geographic Distribution */}
      <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
        <h2 className="text-xl font-bold text-white mb-6">Top Countries</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { country: 'United States', flag: '🇺🇸', percentage: 35 },
            { country: 'United Kingdom', flag: '🇬🇧', percentage: 18 },
            { country: 'Germany', flag: '🇩🇪', percentage: 12 },
            { country: 'Canada', flag: '🇨🇦', percentage: 10 },
            { country: 'Australia', flag: '🇦🇺', percentage: 8 },
            { country: 'Others', flag: '🌍', percentage: 17 },
          ].map((country) => (
            <div key={country.country} className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{country.flag}</span>
                <span className="text-white font-semibold">{country.country}</span>
              </div>
              <span className="text-purple-400 font-semibold">{country.percentage}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

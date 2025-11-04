'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

interface Release {
  id: string;
  title: string;
  artist: string;
  status: 'processing' | 'live' | 'failed';
  streams: number;
  earnings: number;
  releaseDate: string;
}

export default function DashboardPage() {
  const [releases, setReleases] = useState<Release[]>([]);
  const [stats, setStats] = useState({
    totalReleases: 0,
    totalStreams: 0,
    totalEarnings: 0,
    liveReleases: 0
  });

  useEffect(() => {
    const savedReleases = localStorage.getItem('releases');
    if (savedReleases) {
      const releasesData = JSON.parse(savedReleases);
      setReleases(releasesData.slice(0, 5));
      
      const totalStreams = releasesData.reduce((sum: number, r: Release) => sum + r.streams, 0);
      const totalEarnings = releasesData.reduce((sum: number, r: Release) => sum + r.earnings, 0);
      const liveReleases = releasesData.filter((r: Release) => r.status === 'live').length;
      
      setStats({
        totalReleases: releasesData.length,
        totalStreams,
        totalEarnings,
        liveReleases
      });
    }
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live':
        return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'processing':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'failed':
        return 'bg-red-500/20 text-red-400 border-red-500/50';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard Overview</h1>
        <p className="text-gray-400">Track your music distribution performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
          <div className="text-gray-400 text-sm mb-2">Total Releases</div>
          <div className="text-3xl font-bold text-white">{stats.totalReleases}</div>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
          <div className="text-gray-400 text-sm mb-2">Live Releases</div>
          <div className="text-3xl font-bold text-green-400">{stats.liveReleases}</div>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
          <div className="text-gray-400 text-sm mb-2">Total Streams</div>
          <div className="text-3xl font-bold text-white">{stats.totalStreams.toLocaleString()}</div>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
          <div className="text-gray-400 text-sm mb-2">Total Earnings</div>
          <div className="text-3xl font-bold text-purple-400">${stats.totalEarnings.toFixed(2)}</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
        <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/dashboard/upload"
            className="bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-lg text-center font-semibold transition"
          >
            ⬆️ Upload New Release
          </Link>
          <Link
            href="/dashboard/releases"
            className="bg-gray-700 hover:bg-gray-600 text-white p-4 rounded-lg text-center font-semibold transition"
          >
            🎵 View All Releases
          </Link>
          <Link
            href="/dashboard/analytics"
            className="bg-gray-700 hover:bg-gray-600 text-white p-4 rounded-lg text-center font-semibold transition"
          >
            📈 View Analytics
          </Link>
        </div>
      </div>

      {/* Recent Releases */}
      <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-white">Recent Releases</h2>
          <Link href="/dashboard/releases" className="text-purple-400 hover:text-purple-300 text-sm">
            View All →
          </Link>
        </div>
        {releases.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎵</div>
            <p className="text-gray-400 mb-4">No releases yet</p>
            <Link
              href="/dashboard/upload"
              className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              Upload Your First Release
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {releases.map((release) => (
              <div
                key={release.id}
                className="flex items-center justify-between p-4 bg-gray-900 rounded-lg border border-gray-700"
              >
                <div className="flex-1">
                  <h3 className="text-white font-semibold">{release.title}</h3>
                  <p className="text-gray-400 text-sm">{release.artist}</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right hidden sm:block">
                    <div className="text-white font-semibold">{release.streams.toLocaleString()}</div>
                    <div className="text-gray-400 text-sm">streams</div>
                  </div>
                  <div className="text-right hidden sm:block">
                    <div className="text-white font-semibold">${release.earnings.toFixed(2)}</div>
                    <div className="text-gray-400 text-sm">earned</div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(release.status)}`}>
                    {release.status.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Platform Distribution */}
      <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
        <h2 className="text-xl font-bold text-white mb-4">Your Music Is Available On</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-900 p-4 rounded-lg text-center border border-gray-700">
            <div className="text-2xl mb-2">🎵</div>
            <div className="text-white font-semibold">Spotify</div>
          </div>
          <div className="bg-gray-900 p-4 rounded-lg text-center border border-gray-700">
            <div className="text-2xl mb-2">🍎</div>
            <div className="text-white font-semibold">Apple Music</div>
          </div>
          <div className="bg-gray-900 p-4 rounded-lg text-center border border-gray-700">
            <div className="text-2xl mb-2">📺</div>
            <div className="text-white font-semibold">YouTube Music</div>
          </div>
          <div className="bg-gray-900 p-4 rounded-lg text-center border border-gray-700">
            <div className="text-2xl mb-2">🎶</div>
            <div className="text-white font-semibold">TikTok</div>
          </div>
        </div>
      </div>
    </div>
  );
}

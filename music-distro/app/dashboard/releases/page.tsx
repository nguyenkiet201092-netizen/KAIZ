'use client';

import { useEffect, useState } from 'react';

interface Release {
  id: string;
  title: string;
  artist: string;
  album: string;
  genre: string;
  status: 'processing' | 'live' | 'failed';
  streams: number;
  earnings: number;
  releaseDate: string;
}

export default function ReleasesPage() {
  const [releases, setReleases] = useState<Release[]>([]);
  const [filter, setFilter] = useState<'all' | 'live' | 'processing' | 'failed'>('all');

  useEffect(() => {
    const savedReleases = localStorage.getItem('releases');
    if (savedReleases) {
      const releasesData = JSON.parse(savedReleases);
      setReleases(releasesData);
    } else {
      const sampleReleases: Release[] = [
        {
          id: '1',
          title: 'Summer Vibes',
          artist: 'DJ Cool',
          album: 'Summer Collection',
          genre: 'Electronic',
          status: 'live',
          streams: 125430,
          earnings: 523.45,
          releaseDate: '2024-06-15'
        },
        {
          id: '2',
          title: 'Midnight Dreams',
          artist: 'Luna Star',
          album: 'Dreams EP',
          genre: 'Pop',
          status: 'live',
          streams: 89234,
          earnings: 372.15,
          releaseDate: '2024-07-20'
        },
        {
          id: '3',
          title: 'Urban Flow',
          artist: 'MC Rhythm',
          album: 'Street Tales',
          genre: 'Hip Hop',
          status: 'processing',
          streams: 0,
          earnings: 0,
          releaseDate: '2024-11-01'
        }
      ];
      localStorage.setItem('releases', JSON.stringify(sampleReleases));
      setReleases(sampleReleases);
    }
  }, []);

  const filteredReleases = filter === 'all' 
    ? releases 
    : releases.filter(r => r.status === filter);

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

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this release?')) {
      const updatedReleases = releases.filter(r => r.id !== id);
      setReleases(updatedReleases);
      localStorage.setItem('releases', JSON.stringify(updatedReleases));
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">My Releases</h1>
          <p className="text-gray-400">Manage all your music releases</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-2 border-b border-gray-700">
        {(['all', 'live', 'processing', 'failed'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-6 py-3 font-semibold capitalize transition ${
              filter === tab
                ? 'text-purple-400 border-b-2 border-purple-400'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab}
            <span className="ml-2 text-sm">
              ({tab === 'all' ? releases.length : releases.filter(r => r.status === tab).length})
            </span>
          </button>
        ))}
      </div>

      {/* Releases List */}
      {filteredReleases.length === 0 ? (
        <div className="bg-gray-800 p-12 rounded-xl border border-gray-700 text-center">
          <div className="text-6xl mb-4">🎵</div>
          <h3 className="text-xl font-bold text-white mb-2">No releases found</h3>
          <p className="text-gray-400">
            {filter === 'all' 
              ? "You haven't uploaded any releases yet" 
              : `No ${filter} releases`}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredReleases.map((release) => (
            <div
              key={release.id}
              className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-gray-600 transition"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-white">{release.title}</h3>
                      <p className="text-gray-400">{release.artist}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(release.status)}`}>
                      {release.status.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-400 mt-4">
                    <span>📀 {release.album || 'Single'}</span>
                    <span>🎸 {release.genre}</span>
                    <span>📅 {new Date(release.releaseDate).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 lg:gap-8">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{release.streams.toLocaleString()}</div>
                    <div className="text-sm text-gray-400">Total Streams</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-400">${release.earnings.toFixed(2)}</div>
                    <div className="text-sm text-gray-400">Earnings</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition text-sm">
                      View Details
                    </button>
                    <button 
                      onClick={() => handleDelete(release.id)}
                      className="bg-red-600/20 hover:bg-red-600/30 text-red-400 px-4 py-2 rounded-lg transition text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Summary Stats */}
      {releases.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
            <div className="text-gray-400 text-sm mb-2">Total Releases</div>
            <div className="text-3xl font-bold text-white">{releases.length}</div>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
            <div className="text-gray-400 text-sm mb-2">Total Streams</div>
            <div className="text-3xl font-bold text-white">
              {releases.reduce((sum, r) => sum + r.streams, 0).toLocaleString()}
            </div>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
            <div className="text-gray-400 text-sm mb-2">Total Earnings</div>
            <div className="text-3xl font-bold text-purple-400">
              ${releases.reduce((sum, r) => sum + r.earnings, 0).toFixed(2)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

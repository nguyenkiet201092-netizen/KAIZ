'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function UploadPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    album: '',
    genre: 'pop',
    releaseDate: '',
    audioFile: null as File | null,
    coverArt: null as File | null,
    platforms: {
      spotify: true,
      appleMusic: true,
      youtubeMusic: true,
      tiktok: true,
      amazonMusic: false,
      deezer: false,
    }
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'audioFile' | 'coverArt') => {
    if (e.target.files && e.target.files[0]) {
      setFormData({
        ...formData,
        [field]: e.target.files[0]
      });
    }
  };

  const handlePlatformToggle = (platform: string) => {
    setFormData({
      ...formData,
      platforms: {
        ...formData.platforms,
        [platform]: !formData.platforms[platform as keyof typeof formData.platforms]
      }
    });
  };

  const handleSubmit = () => {
    const newRelease = {
      id: Date.now().toString(),
      title: formData.title,
      artist: formData.artist,
      album: formData.album,
      genre: formData.genre,
      status: 'processing' as const,
      streams: 0,
      earnings: 0,
      releaseDate: formData.releaseDate,
      platforms: formData.platforms
    };

    const savedReleases = localStorage.getItem('releases');
    const releases = savedReleases ? JSON.parse(savedReleases) : [];
    releases.unshift(newRelease);
    localStorage.setItem('releases', JSON.stringify(releases));

    router.push('/dashboard/releases');
  };

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Upload New Release</h1>
        <p className="text-gray-400">Distribute your music to streaming platforms worldwide</p>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                step >= s ? 'bg-purple-600 border-purple-600 text-white' : 'border-gray-600 text-gray-600'
              }`}>
                {s}
              </div>
              {s < 3 && (
                <div className={`flex-1 h-1 mx-2 ${
                  step > s ? 'bg-purple-600' : 'bg-gray-600'
                }`} />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-sm text-gray-400">Track Info</span>
          <span className="text-sm text-gray-400">Upload Files</span>
          <span className="text-sm text-gray-400">Platforms</span>
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-gray-800 p-8 rounded-xl border border-gray-700">
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white mb-6">Track Information</h2>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Track Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-600"
                placeholder="Enter track title"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Artist Name *
              </label>
              <input
                type="text"
                name="artist"
                value={formData.artist}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-600"
                placeholder="Enter artist name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Album Name
              </label>
              <input
                type="text"
                name="album"
                value={formData.album}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-600"
                placeholder="Enter album name (optional)"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Genre *
                </label>
                <select
                  name="genre"
                  value={formData.genre}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-600"
                >
                  <option value="pop">Pop</option>
                  <option value="rock">Rock</option>
                  <option value="hiphop">Hip Hop</option>
                  <option value="electronic">Electronic</option>
                  <option value="jazz">Jazz</option>
                  <option value="classical">Classical</option>
                  <option value="country">Country</option>
                  <option value="rnb">R&B</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Release Date *
                </label>
                <input
                  type="date"
                  name="releaseDate"
                  value={formData.releaseDate}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white mb-6">Upload Files</h2>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Audio File *
              </label>
              <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center hover:border-purple-600 transition">
                <input
                  type="file"
                  accept="audio/*"
                  onChange={(e) => handleFileChange(e, 'audioFile')}
                  className="hidden"
                  id="audioFile"
                />
                <label htmlFor="audioFile" className="cursor-pointer">
                  <div className="text-4xl mb-4">🎵</div>
                  {formData.audioFile ? (
                    <div>
                      <p className="text-white font-semibold">{formData.audioFile.name}</p>
                      <p className="text-gray-400 text-sm mt-2">Click to change file</p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-white font-semibold">Click to upload audio file</p>
                      <p className="text-gray-400 text-sm mt-2">WAV, MP3, FLAC (Max 500MB)</p>
                    </div>
                  )}
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Cover Art *
              </label>
              <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center hover:border-purple-600 transition">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange(e, 'coverArt')}
                  className="hidden"
                  id="coverArt"
                />
                <label htmlFor="coverArt" className="cursor-pointer">
                  <div className="text-4xl mb-4">🖼️</div>
                  {formData.coverArt ? (
                    <div>
                      <p className="text-white font-semibold">{formData.coverArt.name}</p>
                      <p className="text-gray-400 text-sm mt-2">Click to change image</p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-white font-semibold">Click to upload cover art</p>
                      <p className="text-gray-400 text-sm mt-2">JPG, PNG (Min 3000x3000px)</p>
                    </div>
                  )}
                </label>
              </div>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/50 rounded-lg p-4">
              <p className="text-blue-400 text-sm">
                💡 <strong>Tip:</strong> High-quality cover art (3000x3000px) ensures your music looks great on all platforms.
              </p>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white mb-6">Select Platforms</h2>
            <p className="text-gray-400 mb-6">Choose where you want your music to be distributed</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(formData.platforms).map(([platform, enabled]) => (
                <div
                  key={platform}
                  onClick={() => handlePlatformToggle(platform)}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition ${
                    enabled
                      ? 'bg-purple-600/20 border-purple-600'
                      : 'bg-gray-900 border-gray-700 hover:border-gray-600'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-white font-semibold capitalize">
                        {platform.replace(/([A-Z])/g, ' $1').trim()}
                      </h3>
                      <p className="text-gray-400 text-sm">Streaming platform</p>
                    </div>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      enabled ? 'bg-purple-600 border-purple-600' : 'border-gray-600'
                    }`}>
                      {enabled && <span className="text-white text-sm">✓</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-green-500/10 border border-green-500/50 rounded-lg p-4">
              <p className="text-green-400 text-sm">
                ✓ Your music will be distributed to {Object.values(formData.platforms).filter(Boolean).length} platforms
              </p>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8 pt-6 border-t border-gray-700">
          <button
            onClick={prevStep}
            disabled={step === 1}
            className={`px-6 py-3 rounded-lg font-semibold transition ${
              step === 1
                ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                : 'bg-gray-700 hover:bg-gray-600 text-white'
            }`}
          >
            ← Previous
          </button>
          
          {step < 3 ? (
            <button
              onClick={nextStep}
              disabled={
                (step === 1 && (!formData.title || !formData.artist || !formData.releaseDate)) ||
                (step === 2 && (!formData.audioFile || !formData.coverArt))
              }
              className={`px-6 py-3 rounded-lg font-semibold transition ${
                (step === 1 && (!formData.title || !formData.artist || !formData.releaseDate)) ||
                (step === 2 && (!formData.audioFile || !formData.coverArt))
                  ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                  : 'bg-purple-600 hover:bg-purple-700 text-white'
              }`}
            >
              Next →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              Submit Release
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

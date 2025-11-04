import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900">
      {/* Navigation */}
      <nav className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-white">MusicDistro</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/login" className="text-gray-300 hover:text-white transition">
                Login
              </Link>
              <Link 
                href="/signup" 
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-full transition"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
          Distribute Your Music
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            To The World
          </span>
        </h1>
        <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
          Upload your music once and get it on Spotify, Apple Music, TikTok, YouTube Music, and 150+ streaming platforms worldwide.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/signup" 
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition"
          >
            Get Started Free
          </Link>
          <Link 
            href="#pricing" 
            className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition"
          >
            View Pricing
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-white text-center mb-16">Why Artists Choose Us</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700">
            <div className="text-4xl mb-4">🎵</div>
            <h3 className="text-2xl font-bold text-white mb-4">Unlimited Uploads</h3>
            <p className="text-gray-300">
              Upload unlimited songs and albums. No restrictions on your creativity.
            </p>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-2xl font-bold text-white mb-4">Keep 100% Royalties</h3>
            <p className="text-gray-300">
              You keep all your earnings. We never take a cut of your royalties.
            </p>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-2xl font-bold text-white mb-4">Fast Distribution</h3>
            <p className="text-gray-300">
              Your music goes live on all platforms within 24-48 hours.
            </p>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-2xl font-bold text-white mb-4">Real-Time Analytics</h3>
            <p className="text-gray-300">
              Track your streams, earnings, and audience insights in real-time.
            </p>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700">
            <div className="text-4xl mb-4">🌍</div>
            <h3 className="text-2xl font-bold text-white mb-4">Global Reach</h3>
            <p className="text-gray-300">
              Distribute to 150+ streaming platforms and digital stores worldwide.
            </p>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-2xl font-bold text-white mb-4">Easy to Use</h3>
            <p className="text-gray-300">
              Simple upload process. No technical knowledge required.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-white text-center mb-4">Simple, Transparent Pricing</h2>
        <p className="text-xl text-gray-300 text-center mb-16">Choose the plan that works for you</p>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Free Plan */}
          <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700">
            <h3 className="text-2xl font-bold text-white mb-2">Free</h3>
            <div className="text-4xl font-bold text-white mb-6">
              $0<span className="text-lg text-gray-400">/year</span>
            </div>
            <ul className="space-y-4 mb-8">
              <li className="text-gray-300">✓ 1 release per year</li>
              <li className="text-gray-300">✓ Basic analytics</li>
              <li className="text-gray-300">✓ 50+ platforms</li>
              <li className="text-gray-300">✓ Keep 100% royalties</li>
            </ul>
            <Link 
              href="/signup" 
              className="block w-full bg-gray-700 hover:bg-gray-600 text-white text-center px-6 py-3 rounded-full transition"
            >
              Get Started
            </Link>
          </div>

          {/* Standard Plan */}
          <div className="bg-gradient-to-b from-purple-600 to-purple-800 p-8 rounded-2xl border-2 border-purple-400 transform scale-105">
            <div className="bg-purple-400 text-purple-900 text-sm font-bold px-3 py-1 rounded-full inline-block mb-4">
              MOST POPULAR
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Standard</h3>
            <div className="text-4xl font-bold text-white mb-6">
              $19.99<span className="text-lg text-purple-200">/year</span>
            </div>
            <ul className="space-y-4 mb-8">
              <li className="text-white">✓ Unlimited releases</li>
              <li className="text-white">✓ Advanced analytics</li>
              <li className="text-white">✓ 150+ platforms</li>
              <li className="text-white">✓ Keep 100% royalties</li>
              <li className="text-white">✓ Priority support</li>
            </ul>
            <Link 
              href="/signup" 
              className="block w-full bg-white hover:bg-gray-100 text-purple-600 text-center px-6 py-3 rounded-full font-semibold transition"
            >
              Get Started
            </Link>
          </div>

          {/* Premium Plan */}
          <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700">
            <h3 className="text-2xl font-bold text-white mb-2">Premium</h3>
            <div className="text-4xl font-bold text-white mb-6">
              $49.99<span className="text-lg text-gray-400">/year</span>
            </div>
            <ul className="space-y-4 mb-8">
              <li className="text-gray-300">✓ Everything in Standard</li>
              <li className="text-gray-300">✓ Custom label name</li>
              <li className="text-gray-300">✓ YouTube monetization</li>
              <li className="text-gray-300">✓ Instant verification</li>
              <li className="text-gray-300">✓ 24/7 priority support</li>
            </ul>
            <Link 
              href="/signup" 
              className="block w-full bg-purple-600 hover:bg-purple-700 text-white text-center px-6 py-3 rounded-full transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-white text-center mb-16">Distribute To All Major Platforms</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
          <div className="text-white text-2xl font-bold">Spotify</div>
          <div className="text-white text-2xl font-bold">Apple Music</div>
          <div className="text-white text-2xl font-bold">YouTube Music</div>
          <div className="text-white text-2xl font-bold">TikTok</div>
          <div className="text-white text-2xl font-bold">Amazon Music</div>
          <div className="text-white text-2xl font-bold">Deezer</div>
          <div className="text-white text-2xl font-bold">Tidal</div>
          <div className="text-white text-2xl font-bold">Pandora</div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to Share Your Music?
        </h2>
        <p className="text-xl text-gray-300 mb-8">
          Join thousands of artists distributing their music worldwide
        </p>
        <Link 
          href="/signup" 
          className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-12 py-4 rounded-full text-lg font-semibold transition"
        >
          Start Distributing Today
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-gray-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-white font-bold text-lg mb-4">MusicDistro</h3>
              <p className="text-gray-400">Empowering artists to share their music with the world.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="text-gray-400 hover:text-white transition">Features</Link></li>
                <li><Link href="#pricing" className="text-gray-400 hover:text-white transition">Pricing</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="text-gray-400 hover:text-white transition">About</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition">Blog</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="text-gray-400 hover:text-white transition">Privacy</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© 2025 MusicDistro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

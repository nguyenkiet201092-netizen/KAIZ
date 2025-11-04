'use client';

import { useEffect, useState } from 'react';

export default function SettingsPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    artistName: '',
    labelName: '',
    plan: 'standard',
    paymentMethod: 'paypal',
    paypalEmail: '',
  });

  useEffect(() => {
    const userName = localStorage.getItem('userName') || '';
    const userEmail = localStorage.getItem('userEmail') || '';
    const userPlan = localStorage.getItem('userPlan') || 'standard';
    
    setFormData({
      ...formData,
      name: userName,
      email: userEmail,
      plan: userPlan,
    });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = (section: string) => {
    if (section === 'profile') {
      localStorage.setItem('userName', formData.name);
      localStorage.setItem('userEmail', formData.email);
    }
    alert(`${section} settings saved successfully!`);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-400">Manage your account and preferences</p>
      </div>

      {/* Profile Settings */}
      <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
        <h2 className="text-xl font-bold text-white mb-6">Profile Information</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Artist Name
            </label>
            <input
              type="text"
              name="artistName"
              value={formData.artistName}
              onChange={handleChange}
              placeholder="Your stage name"
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Label Name (Optional)
            </label>
            <input
              type="text"
              name="labelName"
              value={formData.labelName}
              onChange={handleChange}
              placeholder="Your record label"
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-600"
            />
          </div>
          <button
            onClick={() => handleSave('profile')}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            Save Profile
          </button>
        </div>
      </div>

      {/* Subscription Plan */}
      <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
        <h2 className="text-xl font-bold text-white mb-6">Subscription Plan</h2>
        <div className="space-y-4">
          <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
            <div className="flex justify-between items-center mb-2">
              <span className="text-white font-semibold">Current Plan</span>
              <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold capitalize">
                {formData.plan}
              </span>
            </div>
            <p className="text-gray-400 text-sm">
              {formData.plan === 'free' && 'Free plan - 1 release per year'}
              {formData.plan === 'standard' && 'Standard plan - $19.99/year - Unlimited releases'}
              {formData.plan === 'premium' && 'Premium plan - $49.99/year - All features included'}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className={`p-4 rounded-lg border-2 cursor-pointer transition ${
              formData.plan === 'free' ? 'border-purple-600 bg-purple-600/10' : 'border-gray-700 hover:border-gray-600'
            }`}>
              <h3 className="text-white font-semibold mb-2">Free</h3>
              <div className="text-2xl font-bold text-white mb-2">$0<span className="text-sm text-gray-400">/year</span></div>
              <ul className="text-sm text-gray-400 space-y-1">
                <li>✓ 1 release/year</li>
                <li>✓ Basic analytics</li>
                <li>✓ 50+ platforms</li>
              </ul>
            </div>
            
            <div className={`p-4 rounded-lg border-2 cursor-pointer transition ${
              formData.plan === 'standard' ? 'border-purple-600 bg-purple-600/10' : 'border-gray-700 hover:border-gray-600'
            }`}>
              <h3 className="text-white font-semibold mb-2">Standard</h3>
              <div className="text-2xl font-bold text-white mb-2">$19.99<span className="text-sm text-gray-400">/year</span></div>
              <ul className="text-sm text-gray-400 space-y-1">
                <li>✓ Unlimited releases</li>
                <li>✓ Advanced analytics</li>
                <li>✓ 150+ platforms</li>
              </ul>
            </div>
            
            <div className={`p-4 rounded-lg border-2 cursor-pointer transition ${
              formData.plan === 'premium' ? 'border-purple-600 bg-purple-600/10' : 'border-gray-700 hover:border-gray-600'
            }`}>
              <h3 className="text-white font-semibold mb-2">Premium</h3>
              <div className="text-2xl font-bold text-white mb-2">$49.99<span className="text-sm text-gray-400">/year</span></div>
              <ul className="text-sm text-gray-400 space-y-1">
                <li>✓ All Standard features</li>
                <li>✓ Custom label</li>
                <li>✓ YouTube monetization</li>
              </ul>
            </div>
          </div>
          
          <button className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition">
            Change Plan
          </button>
        </div>
      </div>

      {/* Payment Settings */}
      <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
        <h2 className="text-xl font-bold text-white mb-6">Payment Settings</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Payment Method
            </label>
            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-600"
            >
              <option value="paypal">PayPal</option>
              <option value="bank">Bank Transfer</option>
              <option value="stripe">Stripe</option>
            </select>
          </div>
          
          {formData.paymentMethod === 'paypal' && (
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                PayPal Email
              </label>
              <input
                type="email"
                name="paypalEmail"
                value={formData.paypalEmail}
                onChange={handleChange}
                placeholder="your@paypal.com"
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-600"
              />
            </div>
          )}
          
          <div className="bg-blue-500/10 border border-blue-500/50 rounded-lg p-4">
            <p className="text-blue-400 text-sm">
              💡 Earnings are paid out monthly when your balance reaches $50 or more.
            </p>
          </div>
          
          <button
            onClick={() => handleSave('payment')}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            Save Payment Settings
          </button>
        </div>
      </div>

      {/* Security Settings */}
      <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
        <h2 className="text-xl font-bold text-white mb-6">Security</h2>
        <div className="space-y-4">
          <button className="w-full bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition text-left">
            Change Password
          </button>
          <button className="w-full bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition text-left">
            Enable Two-Factor Authentication
          </button>
          <button className="w-full bg-red-600/20 hover:bg-red-600/30 text-red-400 px-6 py-3 rounded-lg font-semibold transition text-left">
            Delete Account
          </button>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
        <h2 className="text-xl font-bold text-white mb-6">Notifications</h2>
        <div className="space-y-4">
          {[
            { id: 'email', label: 'Email notifications', description: 'Receive updates via email' },
            { id: 'releases', label: 'Release updates', description: 'Get notified when releases go live' },
            { id: 'earnings', label: 'Earnings reports', description: 'Monthly earnings summaries' },
            { id: 'marketing', label: 'Marketing emails', description: 'Tips and promotional content' },
          ].map((item) => (
            <div key={item.id} className="flex items-center justify-between p-4 bg-gray-900 rounded-lg">
              <div>
                <h3 className="text-white font-semibold">{item.label}</h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-purple-600 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

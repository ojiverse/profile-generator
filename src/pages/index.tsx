import React from 'react';
import { useRouter } from 'next/router';

export default function Home() {
  const router = useRouter();

  const handleLogin = () => {
    window.location.href = '/api/auth/login';
  };

  const handleTestProfile = () => {
    router.push({
      pathname: '/profile',
      query: {
        username: 'TestUser',
        avatarUrl: 'https://cdn.discordapp.com/embed/avatars/0.png'
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Discord Profile Card Generator
          </h1>
          <p className="text-gray-600">
            Generate beautiful profile cards from your Discord account
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={handleLogin}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
          >
            Login with Discord
          </button>

          <button
            onClick={handleTestProfile}
            className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg transition duration-200"
          >
            View Demo Profile
          </button>
        </div>

        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-semibold text-blue-900 mb-2">Features:</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>✓ Discord OAuth2 authentication</li>
            <li>✓ Beautiful profile card design</li>
            <li>✓ Download as PNG image</li>
            <li>✓ Quick and easy to use</li>
          </ul>
        </div>

        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Powered by Next.js and Discord API</p>
        </div>
      </div>
    </div>
  );
}

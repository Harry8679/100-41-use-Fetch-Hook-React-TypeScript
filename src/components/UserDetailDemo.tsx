import { useState } from 'react';
import { useFetch } from '../hooks';
import type { User } from '../types';

const UserDetailDemo = () => {
  const [userId, setUserId] = useState(1);
  const { data, loading, error, refetch } = useFetch<User>(
    `https://jsonplaceholder.typicode.com/users/${userId}`
  );

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Détails Utilisateur
      </h3>

      {/* User Selector */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
          Sélectionner un utilisateur (ID: {userId})
        </label>
        <input
          type="range"
          min="1"
          max="10"
          value={userId}
          onChange={(e) => setUserId(parseInt(e.target.value))}
          className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
        />
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-500 mt-1">
          <span>1</span>
          <span>10</span>
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center p-12">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
        </div>
      )}

      {error && (
        <div className="p-6 bg-red-100 dark:bg-red-900/20 rounded-lg">
          <p className="text-red-600 dark:text-red-500 font-semibold">{error}</p>
          <button
            onClick={refetch}
            className="mt-4 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors"
          >
            🔄 Réessayer
          </button>
        </div>
      )}

      {!loading && !error && data && (
        <div className="space-y-4">
          {/* User Header */}
          <div className="p-6 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl text-center">
            <div className="w-24 h-24 bg-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-4xl font-bold">
              {data.name.charAt(0)}
            </div>
            <h4 className="text-2xl font-bold text-gray-800 dark:text-white mb-1">
              {data.name}
            </h4>
            <p className="text-gray-600 dark:text-gray-400">@{data.username}</p>
          </div>

          {/* Contact Info */}
          <div className="p-6 bg-gray-50 dark:bg-gray-700/50 rounded-xl space-y-3">
            <h5 className="font-bold text-gray-800 dark:text-white mb-4">
              📞 Contact
            </h5>
            <div className="flex items-center gap-3">
              <span className="text-2xl">📧</span>
              <div>
                <div className="text-sm text-gray-500 dark:text-gray-500">Email</div>
                <div className="text-gray-800 dark:text-white">{data.email}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">📱</span>
              <div>
                <div className="text-sm text-gray-500 dark:text-gray-500">Téléphone</div>
                <div className="text-gray-800 dark:text-white">{data.phone}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">🌐</span>
              <div>
                <div className="text-sm text-gray-500 dark:text-gray-500">Website</div>
                <div className="text-gray-800 dark:text-white">{data.website}</div>
              </div>
            </div>
          </div>

          {/* Address */}
          <div className="p-6 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
            <h5 className="font-bold text-gray-800 dark:text-white mb-4">
              📍 Adresse
            </h5>
            <div className="text-gray-800 dark:text-white">
              {data.address.street}, {data.address.suite}
              <br />
              {data.address.city}, {data.address.zipcode}
            </div>
          </div>

          {/* Company */}
          <div className="p-6 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
            <h5 className="font-bold text-gray-800 dark:text-white mb-4">
              🏢 Entreprise
            </h5>
            <div className="text-xl font-bold text-gray-800 dark:text-white mb-2">
              {data.company.name}
            </div>
            <div className="text-gray-600 dark:text-gray-400 italic mb-1">
              "{data.company.catchPhrase}"
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-500">
              {data.company.bs}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDetailDemo;
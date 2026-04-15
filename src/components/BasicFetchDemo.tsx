import { useFetch } from '../hooks';
import type { User } from '../types';

const BasicFetchDemo = () => {
  const { data, loading, error, refetch } = useFetch<User>(
    'https://jsonplaceholder.typicode.com/users/1'
  );

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
          Fetch Basique
        </h3>
        <div className="flex items-center justify-center p-12">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
          Fetch Basique
        </h3>
        <div className="p-6 bg-red-100 dark:bg-red-900/20 rounded-lg">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-4xl">❌</span>
            <div className="font-bold text-red-700 dark:text-red-400 text-xl">
              Erreur
            </div>
          </div>
          <p className="text-red-600 dark:text-red-500">{error}</p>
          <button
            onClick={refetch}
            className="mt-4 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors"
          >
            🔄 Réessayer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Fetch Basique
      </h3>

      {data && (
        <div className="space-y-6">
          {/* User Card */}
          <div className="p-6 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                {data.name.charAt(0)}
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-800 dark:text-white">
                  {data.name}
                </h4>
                <p className="text-gray-600 dark:text-gray-400">@{data.username}</p>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-xl">📧</span>
                <span className="text-gray-700 dark:text-gray-300">{data.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl">📱</span>
                <span className="text-gray-700 dark:text-gray-300">{data.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl">🌐</span>
                <span className="text-gray-700 dark:text-gray-300">{data.website}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl">🏢</span>
                <span className="text-gray-700 dark:text-gray-300">
                  {data.company.name}
                </span>
              </div>
            </div>
          </div>

          {/* Refetch Button */}
          <button
            onClick={refetch}
            className="w-full px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
          >
            🔄 Recharger les données
          </button>
        </div>
      )}
    </div>
  );
};

export default BasicFetchDemo;
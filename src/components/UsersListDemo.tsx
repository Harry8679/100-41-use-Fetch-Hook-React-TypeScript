import { useFetch } from '../hooks';
import type { User } from '../types';

const UsersListDemo = () => {
  const { data, loading, error, refetch } = useFetch<User[]>(
    'https://jsonplaceholder.typicode.com/users'
  );

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
          Liste d'Utilisateurs
        </h3>
        <button
          onClick={refetch}
          disabled={loading}
          className="px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-colors"
        >
          🔄 Recharger
        </button>
      </div>

      {loading && (
        <div className="flex items-center justify-center p-12">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
        </div>
      )}

      {error && (
        <div className="p-6 bg-red-100 dark:bg-red-900/20 rounded-lg">
          <div className="flex items-center gap-3">
            <span className="text-4xl">❌</span>
            <div>
              <div className="font-bold text-red-700 dark:text-red-400 text-xl">
                Erreur de chargement
              </div>
              <p className="text-red-600 dark:text-red-500">{error}</p>
            </div>
          </div>
        </div>
      )}

      {!loading && !error && data && (
        <div className="space-y-3">
          <div className="p-4 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
            <p className="text-blue-700 dark:text-blue-400 font-semibold">
              {data.length} utilisateurs chargés
            </p>
          </div>

          <div className="grid gap-3 max-h-96 overflow-y-auto">
            {data.map((user) => (
              <div
                key={user.id}
                className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-gray-800 dark:text-white">
                        {user.name}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        @{user.username}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {user.email}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-500">
                      {user.company.name}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersListDemo;
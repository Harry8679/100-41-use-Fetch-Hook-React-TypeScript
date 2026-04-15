import { useState } from 'react';
import { useFetch } from '../hooks';

interface ApiResponse {
  [key: string]: unknown;
}

const ErrorHandlingDemo = () => {
  const [url, setUrl] = useState('https://jsonplaceholder.typicode.com/users/1');
  const { data, loading, error, refetch } = useFetch<ApiResponse>(url);

  const testUrls = [
    { label: 'URL Valide', url: 'https://jsonplaceholder.typicode.com/users/1' },
    { label: 'Erreur 404', url: 'https://jsonplaceholder.typicode.com/invalid' },
    { label: 'URL Invalide', url: 'https://invalid-url-that-does-not-exist.com/api' },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
        Gestion d'Erreurs
      </h3>

      {/* Test URLs */}
      <div className="space-y-3 mb-6">
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          Tester différents scénarios :
        </label>
        {testUrls.map((test) => (
          <button
            key={test.label}
            onClick={() => setUrl(test.url)}
            className={`w-full px-4 py-3 rounded-lg font-semibold transition-colors text-left ${
              url === test.url
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {test.label}
          </button>
        ))}
      </div>

      {/* Current URL */}
      <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg mb-6">
        <div className="text-sm text-gray-500 dark:text-gray-500 mb-1">URL actuelle :</div>
        <div className="text-sm text-gray-800 dark:text-white font-mono break-all">
          {url}
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="p-8 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
          <div className="flex items-center justify-center gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
            <div className="text-blue-700 dark:text-blue-400 font-semibold">
              Chargement en cours...
            </div>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="p-6 bg-red-100 dark:bg-red-900/20 rounded-lg border-2 border-red-500 animate-scale-in">
          <div className="flex items-start gap-4 mb-4">
            <span className="text-5xl">❌</span>
            <div className="flex-1">
              <div className="font-bold text-red-700 dark:text-red-400 text-xl mb-2">
                Erreur détectée
              </div>
              <div className="p-3 bg-red-200 dark:bg-red-900/40 rounded text-red-800 dark:text-red-300 font-mono text-sm">
                {error}
              </div>
            </div>
          </div>
          <button
            onClick={refetch}
            className="w-full px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors"
          >
            🔄 Réessayer la requête
          </button>
        </div>
      )}

      {/* Success State */}
      {!loading && !error && data && (
        <div className="p-6 bg-green-100 dark:bg-green-900/20 rounded-lg border-2 border-green-500 animate-scale-in">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">✅</span>
            <div className="font-bold text-green-700 dark:text-green-400 text-xl">
              Requête réussie !
            </div>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <pre className="text-xs text-gray-800 dark:text-white overflow-x-auto">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>
        </div>
      )}

      {/* Info */}
      <div className="mt-6 p-4 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
        <p className="text-sm text-blue-700 dark:text-blue-400">
          💡 Testez différentes URLs pour voir comment le hook gère les erreurs !
        </p>
      </div>
    </div>
  );
};

export default ErrorHandlingDemo;
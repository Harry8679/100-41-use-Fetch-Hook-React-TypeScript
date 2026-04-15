import { useFetch } from '../hooks';
import type { Todo } from '../types';

const TodosListDemo = () => {
  const { data, loading, error, refetch } = useFetch<Todo[]>(
    'https://jsonplaceholder.typicode.com/todos?_limit=15'
  );

  const completedCount = data?.filter((todo) => todo.completed).length || 0;
  const activeCount = data?.filter((todo) => !todo.completed).length || 0;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
          Liste de Tâches
        </h3>
        <button
          onClick={refetch}
          disabled={loading}
          className="px-4 py-2 bg-purple-500 hover:bg-purple-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-colors"
        >
          🔄 Recharger
        </button>
      </div>

      {loading && (
        <div className="flex items-center justify-center p-12">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-500 border-t-transparent"></div>
        </div>
      )}

      {error && (
        <div className="p-6 bg-red-100 dark:bg-red-900/20 rounded-lg">
          <p className="text-red-600 dark:text-red-500 font-semibold">{error}</p>
        </div>
      )}

      {!loading && !error && data && (
        <div className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 bg-blue-100 dark:bg-blue-900/20 rounded-lg text-center">
              <div className="text-sm text-blue-700 dark:text-blue-400 mb-1">
                Total
              </div>
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-300">
                {data.length}
              </div>
            </div>

            <div className="p-4 bg-green-100 dark:bg-green-900/20 rounded-lg text-center">
              <div className="text-sm text-green-700 dark:text-green-400 mb-1">
                Terminées
              </div>
              <div className="text-2xl font-bold text-green-600 dark:text-green-300">
                {completedCount}
              </div>
            </div>

            <div className="p-4 bg-orange-100 dark:bg-orange-900/20 rounded-lg text-center">
              <div className="text-sm text-orange-700 dark:text-orange-400 mb-1">
                Actives
              </div>
              <div className="text-2xl font-bold text-orange-600 dark:text-orange-300">
                {activeCount}
              </div>
            </div>
          </div>

          {/* Todos List */}
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {data.map((todo) => (
              <div
                key={todo.id}
                className={`p-4 rounded-lg flex items-center gap-3 transition-colors ${
                  todo.completed
                    ? 'bg-green-100 dark:bg-green-900/20'
                    : 'bg-gray-50 dark:bg-gray-700/50'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    todo.completed
                      ? 'bg-green-500 border-green-500'
                      : 'border-gray-300 dark:border-gray-600'
                  }`}
                >
                  {todo.completed && <span className="text-white text-sm">✓</span>}
                </div>
                <span
                  className={`flex-1 ${
                    todo.completed
                      ? 'line-through text-gray-500 dark:text-gray-500'
                      : 'text-gray-800 dark:text-white'
                  }`}
                >
                  {todo.title}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-500">
                  #{todo.id}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TodosListDemo;
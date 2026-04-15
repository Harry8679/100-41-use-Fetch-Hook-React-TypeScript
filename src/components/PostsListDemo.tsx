import { useFetch } from '../hooks';
import type { Post } from '../types';

const PostsListDemo = () => {
  const { data, loading, error, refetch } = useFetch<Post[]>(
    'https://jsonplaceholder.typicode.com/posts?_limit=10'
  );

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
          Articles de Blog
        </h3>
        <button
          onClick={refetch}
          disabled={loading}
          className="px-4 py-2 bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-colors"
        >
          🔄 Recharger
        </button>
      </div>

      {loading && (
        <div className="flex items-center justify-center p-12">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-green-500 border-t-transparent"></div>
        </div>
      )}

      {error && (
        <div className="p-6 bg-red-100 dark:bg-red-900/20 rounded-lg">
          <p className="text-red-600 dark:text-red-500 font-semibold">{error}</p>
        </div>
      )}

      {!loading && !error && data && (
        <div className="space-y-4">
          {data.map((post) => (
            <div
              key={post.id}
              className="p-6 bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/10 dark:to-blue-900/10 rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-500 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center text-white font-bold shrink-0">
                  {post.id}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-800 dark:text-white mb-2 capitalize">
                    {post.title}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                    {post.body}
                  </p>
                  <div className="mt-3 text-xs text-gray-500 dark:text-gray-500">
                    Par l'utilisateur #{post.userId}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PostsListDemo;
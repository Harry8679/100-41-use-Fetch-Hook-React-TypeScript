import BasicFetchDemo from './BasicFetchDemo';
import UsersListDemo from './UsersListDemo';
import PostsListDemo from './PostsListDemo';
import TodosListDemo from './TodosListDemo';
import PhotosGalleryDemo from './PhotosGalleryDemo';
import UserDetailDemo from './UserDetailDemo';
import ErrorHandlingDemo from './ErrorHandlingDemo';

const FetchDemo = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">
            🎯 useFetch Hook
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg mb-2">
            Projet 41/100 • API Data Fetching
          </p>
          <p className="text-gray-500 dark:text-gray-500 text-sm">
            Hook personnalisé pour gérer les appels API avec loading, error et data states
          </p>
        </div>

        {/* Demos */}
        <div className="space-y-8">
          {/* Row 1 */}
          <div className="grid lg:grid-cols-2 gap-8">
            <BasicFetchDemo />
            <UsersListDemo />
          </div>

          {/* Row 2 */}
          <div className="grid lg:grid-cols-2 gap-8">
            <PostsListDemo />
            <TodosListDemo />
          </div>

          {/* Row 3 */}
          <div className="grid lg:grid-cols-2 gap-8">
            <PhotosGalleryDemo />
            <UserDetailDemo />
          </div>

          {/* Row 4 */}
          <ErrorHandlingDemo />

          {/* Features */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              ✨ Fonctionnalités
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Loading State</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    État de chargement
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Error Handling</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Gestion d'erreurs
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Abort Controller</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Annulation requête
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Refetch</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Recharger données
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Generic Types</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Types génériques
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Skip Option</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Skip conditionnel
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Cleanup</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Nettoyage auto
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">Type-Safe</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    100% TypeScript
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Code Examples */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
              💻 Exemples d'utilisation
            </h2>

            <div className="space-y-6">
              {/* Basic Usage */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Utilisation basique :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`import { useFetch } from './hooks';

interface User {
  id: number;
  name: string;
  email: string;
}

const { data, loading, error, refetch } = useFetch<User>(
  'https://api.example.com/user/1'
);

if (loading) return <div>Chargement...</div>;
if (error) return <div>Erreur: {error}</div>;
if (!data) return null;

return (
  <div>
    <h1>{data.name}</h1>
    <p>{data.email}</p>
    <button onClick={refetch}>Recharger</button>
  </div>
);`}
                </pre>
              </div>

              {/* Array Data */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Liste de données :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`interface Post {
  id: number;
  title: string;
  body: string;
}

const { data, loading, error } = useFetch<Post[]>(
  'https://api.example.com/posts'
);

return (
  <div>
    {loading && <Spinner />}
    {error && <ErrorMessage error={error} />}
    {data?.map(post => (
      <PostCard key={post.id} post={post} />
    ))}
  </div>
);`}
                </pre>
              </div>

              {/* Skip Option */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Skip conditionnel :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`const [userId, setUserId] = useState<number | null>(null);

const { data, loading, error } = useFetch<User>(
  \`https://api.example.com/users/\${userId}\`,
  { skip: !userId } // Ne fetch que si userId existe
);

// Fetch seulement après sélection utilisateur
return (
  <div>
    <UserSelector onSelect={setUserId} />
    {userId && (
      <>
        {loading && <Spinner />}
        {data && <UserProfile user={data} />}
      </>
    )}
  </div>
);`}
                </pre>
              </div>

              {/* Dynamic URL */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">URL dynamique :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`const [page, setPage] = useState(1);

const { data, loading, error } = useFetch<Post[]>(
  \`https://api.example.com/posts?page=\${page}&limit=10\`
);

// Re-fetch automatiquement quand la page change
return (
  <div>
    {data?.map(post => <PostCard key={post.id} post={post} />)}
    <Pagination 
      page={page} 
      onPageChange={setPage}
    />
  </div>
);`}
                </pre>
              </div>

              {/* Error Handling */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Gestion d'erreurs :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`const { data, loading, error, refetch } = useFetch<User[]>(
  'https://api.example.com/users'
);

if (error) {
  return (
    <div className="error-container">
      <h2>Oops! Une erreur est survenue</h2>
      <p>{error}</p>
      <button onClick={refetch}>
        🔄 Réessayer
      </button>
    </div>
  );
}

// Continue avec le rendu normal...`}
                </pre>
              </div>

              {/* Multiple Fetches */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Plusieurs requêtes :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`const users = useFetch<User[]>('https://api.example.com/users');
const posts = useFetch<Post[]>('https://api.example.com/posts');
const todos = useFetch<Todo[]>('https://api.example.com/todos');

const isLoading = users.loading || posts.loading || todos.loading;
const hasError = users.error || posts.error || todos.error;

if (isLoading) return <LoadingScreen />;
if (hasError) return <ErrorScreen />;

return (
  <Dashboard 
    users={users.data}
    posts={posts.data}
    todos={todos.data}
  />
);`}
                </pre>
              </div>

              {/* Refetch Pattern */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-3">Pattern refetch :</h3>
                <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
{`const { data, loading, refetch } = useFetch<User[]>(
  'https://api.example.com/users'
);

const handleCreate = async (user: User) => {
  await createUser(user);
  refetch(); // Recharger la liste après création
};

const handleDelete = async (id: number) => {
  await deleteUser(id);
  refetch(); // Recharger la liste après suppression
};

const handleUpdate = async (user: User) => {
  await updateUser(user);
  refetch(); // Recharger la liste après modification
};`}
                </pre>
              </div>
            </div>
          </div>

          {/* Use Cases */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-8 text-white">
            <h2 className="text-2xl font-bold mb-6">🎯 Cas d'usage courants</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <span>📋</span> Listes de données
                </h3>
                <ul className="text-white/90 text-sm space-y-1">
                  <li>• Utilisateurs</li>
                  <li>• Articles de blog</li>
                  <li>• Produits e-commerce</li>
                  <li>• Todos et tâches</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <span>👤</span> Détails ressources
                </h3>
                <ul className="text-white/90 text-sm space-y-1">
                  <li>• Profil utilisateur</li>
                  <li>• Détails produit</li>
                  <li>• Page article</li>
                  <li>• Fiche client</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <span>🖼️</span> Galeries
                </h3>
                <ul className="text-white/90 text-sm space-y-1">
                  <li>• Photos et images</li>
                  <li>• Vidéos</li>
                  <li>• Portfolio</li>
                  <li>• Médias</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <span>📊</span> Dashboards
                </h3>
                <ul className="text-white/90 text-sm space-y-1">
                  <li>• Statistiques</li>
                  <li>• Analytics</li>
                  <li>• Métriques</li>
                  <li>• Rapports</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FetchDemo;
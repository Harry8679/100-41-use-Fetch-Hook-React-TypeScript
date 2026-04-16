import { useState } from 'react';
import { useFetch } from '../hooks';
import type { Photo } from '../types';

const PhotosGalleryDemo = () => {
  const { data, loading, error, refetch } = useFetch<Photo[]>(
    'https://jsonplaceholder.typicode.com/photos?_limit=12'
  );
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());

  const handleImageError = (photoId: number) => {
    setImageErrors((prev) => new Set(prev).add(photoId));
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
          Galerie Photos
        </h3>
        <button
          onClick={refetch}
          disabled={loading}
          className="px-4 py-2 bg-pink-500 hover:bg-pink-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-colors"
        >
          🔄 Recharger
        </button>
      </div>

      {loading && (
        <div className="flex items-center justify-center p-12">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-pink-500 border-t-transparent"></div>
        </div>
      )}

      {error && (
        <div className="p-6 bg-red-100 dark:bg-red-900/20 rounded-lg">
          <p className="text-red-600 dark:text-red-500 font-semibold">{error}</p>
        </div>
      )}

      {!loading && !error && data && (
        <div className="space-y-4">
          <div className="p-4 bg-pink-100 dark:bg-pink-900/20 rounded-lg">
            <p className="text-pink-700 dark:text-pink-400 font-semibold">
              📸 {data.length} photos chargées
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {data.map((photo) => (
              <div
                key={photo.id}
                className="group relative aspect-square bg-gradient-to-br from-pink-100 to-purple-100 dark:from-pink-900/20 dark:to-purple-900/20 rounded-lg overflow-hidden hover:scale-105 transition-transform"
              >
                {!imageErrors.has(photo.id) ? (
                  <>
                    <img
                      src={photo.thumbnailUrl}
                      alt={photo.title}
                      className="w-full h-full object-cover"
                      onError={() => handleImageError(photo.id)}
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/70 transition-colors flex items-center justify-center p-2">
                      <p className="text-white text-xs text-center opacity-0 group-hover:opacity-100 transition-opacity line-clamp-3">
                        {photo.title}
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4">
                    <div className="text-4xl mb-2">🖼️</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400 text-center font-semibold">
                      Photo #{photo.id}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-500 text-center mt-2 line-clamp-2">
                      {photo.title}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotosGalleryDemo;
import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import RecipeCard from '../components/RecipeCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { getFavorites, removeFavorite } from '../services/api';
import { FaHeart } from 'react-icons/fa';

function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    setLoading(true);
    try {
      const data = await getFavorites();
      setFavorites(data);
    } catch (error) {
      toast.error('Failed to load favorites');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = async (recipe) => {
    try {
      const favToRemove = favorites.find((fav) => fav.id === recipe.id);
      if (favToRemove) {
        await removeFavorite(favToRemove.id);
        setFavorites(favorites.filter((fav) => fav.id !== recipe.id));
        toast.success('Removed from favorites');
      }
    } catch (error) {
      toast.error('Failed to remove favorite');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center space-x-3 mb-8">
          <FaHeart className="text-red-500 text-4xl" />
          <h1 className="text-4xl font-bold text-rustic-dark font-serif">Your Favorites</h1>
        </div>

        {favorites.length === 0 ? (
          <div className="text-center py-16">
            <FaHeart className="text-rustic-brown text-6xl mx-auto mb-4" />
            <p className="text-2xl text-rustic-brown mb-4">No favorites yet</p>
            <p className="text-rustic-brown mb-6">
              Start exploring recipes and add your favorites here
            </p>
            <a
              href="/recipes"
              className="inline-block bg-rustic-brown text-rustic-beige px-6 py-3 rounded-lg hover:bg-rustic-dark transition-colors font-semibold"
            >
              Browse Recipes
            </a>
          </div>
        ) : (
          <div>
            <p className="text-rustic-brown mb-6">
              You have {favorites.length} favorite {favorites.length === 1 ? 'recipe' : 'recipes'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {favorites.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  isFavorite={true}
                  onToggleFavorite={handleRemoveFavorite}
                  isCustom={false}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Favorites;

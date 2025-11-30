import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import RecipeCard from '../components/RecipeCard';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import { searchRecipes, getCustomRecipes, getFavorites, addFavorite, removeFavorite, deleteCustomRecipe } from '../services/api';

function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [customRecipes, setCustomRecipes] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useState({ query: '', cuisine: '', type: '' });

  useEffect(() => {
    loadInitialData();
  }, []);
  
  const loadInitialData = async () => {
    setLoading(true);
    try {
      const [apiRecipes, custom, favs] = await Promise.all([
        searchRecipes('pasta'),
        getCustomRecipes(),
        getFavorites(),
      ]);
      setRecipes(apiRecipes);
      setCustomRecipes(custom);
      setFavorites(favs);
    } catch (error) {
      toast.error('Failed to load recipes');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async ({ query, cuisine, type }) => {
    setSearchParams({ query, cuisine, type });
    setLoading(true);
    try {
      const results = await searchRecipes(query || '', cuisine, type);
      setRecipes(results);
      if (results.length === 0) {
        toast.info('No recipes found. Try different search terms.');
      }
    } catch (error) {
      toast.error('Search failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFavorite = async (recipe) => {
    const isFav = favorites.some((fav) => fav.id === recipe.id);

    try {
      if (isFav) {
        const favToRemove = favorites.find((fav) => fav.id === recipe.id);
        await removeFavorite(favToRemove.id);
        setFavorites(favorites.filter((fav) => fav.id !== recipe.id));
        toast.success('Removed from favorites');
      } else {
        const newFav = await addFavorite(recipe);
        setFavorites([...favorites, newFav]);
        toast.success('Added to favorites');
      }
    } catch (error) {
      toast.error('Failed to update favorites');
    }
  };

  const handleDeleteCustomRecipe = async (id) => {
    if (window.confirm('Are you sure you want to delete this recipe?')) {
      try {
        await deleteCustomRecipe(id);
        setCustomRecipes(customRecipes.filter((r) => r.id !== id));
        toast.success('Recipe deleted successfully');
      } catch (error) {
        toast.error('Failed to delete recipe');
      }
    }
  };

  const isFavorite = (recipeId) => {
    return favorites.some((fav) => fav.id === recipeId);
  };

  const allRecipes = [...customRecipes, ...recipes];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-rustic-dark mb-8 font-serif">Discover Recipes</h1>

        <SearchBar onSearch={handleSearch} />

        {loading ? (
          <LoadingSpinner />
        ) : allRecipes.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-2xl text-rustic-brown mb-4">No recipes found</p>
            <p className="text-rustic-brown">Try adjusting your search criteria</p>
          </div>
        ) : (
          <>
            {customRecipes.length > 0 && (
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-rustic-dark mb-4 font-serif">Your Custom Recipes</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {customRecipes.map((recipe) => (
                    <RecipeCard
                      key={`custom-${recipe.id}`}
                      recipe={recipe}
                      isFavorite={isFavorite(recipe.id)}
                      onToggleFavorite={handleToggleFavorite}
                      isCustom={true}
                      onDelete={handleDeleteCustomRecipe}
                    />
                  ))}
                </div>
              </div>
            )}

            {recipes.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-rustic-dark mb-4 font-serif">
                  {searchParams.query || searchParams.cuisine || searchParams.type
                    ? 'Search Results'
                    : 'Popular Recipes'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {recipes.map((recipe) => (
                    <RecipeCard
                      key={`api-${recipe.id}`}
                      recipe={recipe}
                      isFavorite={isFavorite(recipe.id)}
                      onToggleFavorite={handleToggleFavorite}
                      isCustom={false}
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Recipes;

import { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import LoadingSpinner from '../components/LoadingSpinner';
import { getRecipeDetails, getFavorites, addFavorite, removeFavorite } from '../services/api';
import { FaHeart, FaRegHeart, FaClock, FaArrowLeft } from 'react-icons/fa';

function RecipeDetail() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    loadRecipe();
  }, [id]);

  const loadRecipe = async () => {
    setLoading(true);
    try {
      if (location.state?.recipe && location.state?.isCustom) {
        setRecipe(location.state.recipe);
      } else {
        const data = await getRecipeDetails(id);
        setRecipe(data);
      }

      const favorites = await getFavorites();
      setIsFavorite(favorites.some((fav) => fav.id === parseInt(id)));
    } catch (error) {
      toast.error('Failed to load recipe details');
      navigate('/recipes');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFavorite = async () => {
    try {
      if (isFavorite) {
        const favorites = await getFavorites();
        const favToRemove = favorites.find((fav) => fav.id === parseInt(id));
        if (favToRemove) {
          await removeFavorite(favToRemove.id);
          setIsFavorite(false);
          toast.success('Removed from favorites');
        }
      } else {
        await addFavorite(recipe);
        setIsFavorite(true);
        toast.success('Added to favorites');
      }
    } catch (error) {
      toast.error('Failed to update favorites');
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

  if (!recipe) {
    return (
      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          <p className="text-center text-xl text-rustic-brown">Recipe not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-rustic-brown hover:text-rustic-dark mb-6"
        >
          <FaArrowLeft />
          <span>Back</span>
        </button>

        <div className="bg-rustic-beige bg-opacity-90 rounded-xl shadow-md overflow-hidden border border-rustic-brown">
          <div className="relative h-96">
            <img
              src={recipe.image || 'https://via.placeholder.com/800x600?text=No+Image'}
              alt={recipe.title}
              className="w-full h-full object-cover"
            />
            <button
              onClick={handleToggleFavorite}
              className="absolute top-6 right-6 bg-rustic-beige bg-opacity-90 rounded-full p-3 shadow-lg hover:scale-110 transition-transform border border-rustic-brown"
            >
              {isFavorite ? (
                <FaHeart className="text-red-500 text-2xl" />
              ) : (
                <FaRegHeart className="text-rustic-brown text-2xl" />
              )}
            </button>
          </div>

          <div className="p-8">
            <h1 className="text-4xl font-bold text-rustic-dark mb-4 font-serif">{recipe.title}</h1>

            <div className="flex flex-wrap gap-4 mb-6">
              {recipe.readyInMinutes && (
                <div className="flex items-center space-x-2 text-rustic-brown">
                  <FaClock className="text-rustic-brown" />
                  <span>{recipe.readyInMinutes} minutes</span>
                </div>
              )}
              {recipe.cuisines && recipe.cuisines.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {recipe.cuisines.map((cuisine, index) => (
                    <span
                      key={index}
                      className="bg-rustic-brown text-rustic-beige px-3 py-1 rounded-full text-sm"
                    >
                      {cuisine}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {recipe.summary && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-rustic-dark mb-4 font-serif">About</h2>
                <div
                  className="text-rustic-brown leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: recipe.summary }}
                />
              </div>
            )}

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-rustic-dark mb-4 font-serif">Ingredients</h2>
              <ul className="space-y-2">
                {recipe.extendedIngredients && recipe.extendedIngredients.length > 0 ? (
                  recipe.extendedIngredients.map((ingredient, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="text-rustic-brown mt-1">•</span>
                      <span className="text-rustic-dark">{ingredient.original}</span>
                    </li>
                  ))
                ) : (
                  <p className="text-rustic-brown">No ingredients listed</p>
                )}
              </ul>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-rustic-dark mb-4 font-serif">Instructions</h2>
              {recipe.instructions ? (
                <div
                  className="text-rustic-dark leading-relaxed whitespace-pre-line"
                  dangerouslySetInnerHTML={{ __html: recipe.instructions }}
                />
              ) : (
                <p className="text-rustic-brown">No instructions available</p>
              )}
            </div>

            {recipe.analyzedInstructions && recipe.analyzedInstructions.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-rustic-dark mb-4 font-serif">Step by Step</h2>
                <ol className="space-y-4">
                  {recipe.analyzedInstructions[0].steps.map((step) => (
                    <li key={step.number} className="flex space-x-4">
                      <span className="flex-shrink-0 w-8 h-8 bg-rustic-brown text-rustic-beige rounded-full flex items-center justify-center font-semibold">
                        {step.number}
                      </span>
                      <p className="text-rustic-dark flex-1 pt-1">{step.step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecipeDetail;

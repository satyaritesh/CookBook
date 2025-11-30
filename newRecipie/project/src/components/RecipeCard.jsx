import { FaHeart, FaRegHeart, FaClock, FaEdit, FaTrash } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

function RecipeCard({ recipe, isFavorite, onToggleFavorite, isCustom, onDelete }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    if (isCustom) {
      navigate(`/recipe/${recipe.id}`, { state: { recipe, isCustom: true } });
    } else {
      navigate(`/recipe/${recipe.id}`);
    }
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite(recipe);
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    navigate(`/edit-recipe/${recipe.id}`, { state: { recipe } });
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    onDelete(recipe.id);
  };

  return (
    <div
      onClick={handleCardClick}
      className="bg-[#f7e9d3] rounded-xl shadow-md shadow-[#8c5a2b]/40 overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer group border border-[#d2b48c]"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={recipe.image || 'https://via.placeholder.com/400x300?text=No+Image'}
          alt={recipe.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <button
          onClick={handleFavoriteClick}
          className="absolute top-3 right-3 bg-[#f7e9d3] rounded-full p-2 shadow-md shadow-[#8c5a2b]/40 hover:scale-110 transition-transform border border-[#d2b48c]"
        >
          {isFavorite ? (
            <FaHeart className="text-red-500 text-xl" />
          ) : (
            <FaRegHeart className="text-rustic-brown text-xl" />
          )}
        </button>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-rustic-dark mb-2 line-clamp-2 font-serif">
          {recipe.title}
        </h3>

        <div className="flex items-center justify-between text-sm text-rustic-brown mb-3">
          {recipe.readyInMinutes && (
            <div className="flex items-center space-x-1">
              <FaClock className="text-rustic-brown" />
              <span>{recipe.readyInMinutes} min</span>
            </div>
          )}
          {recipe.cuisines && recipe.cuisines.length > 0 && (
            <span className="bg-rustic-brown text-rustic-beige px-2 py-1 rounded-full text-xs">
              {recipe.cuisines[0]}
            </span>
          )}
        </div>

        {isCustom && (
          <div className="flex space-x-2 mt-3">
            <button
              onClick={handleEdit}
              className="flex-1 flex items-center justify-center space-x-1 bg-rustic-brown text-rustic-beige py-2 rounded-lg hover:bg-rustic-dark transition-colors"
            >
              <FaEdit />
              <span>Edit</span>
            </button>
            <button
              onClick={handleDelete}
              className="flex-1 flex items-center justify-center space-x-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition-colors"
            >
              <FaTrash />
              <span>Delete</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default RecipeCard;

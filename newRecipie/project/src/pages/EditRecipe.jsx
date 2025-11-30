import { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { updateCustomRecipe } from '../services/api';
import { FaPlus, FaTrash } from 'react-icons/fa';

function EditRecipe() {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const existingRecipe = location.state?.recipe;

  const [formData, setFormData] = useState({
    title: '',
    image: '',
    readyInMinutes: '',
    cuisines: [],
    instructions: '',
    extendedIngredients: [],
  });

  const [currentIngredient, setCurrentIngredient] = useState('');
  const [currentCuisine, setCurrentCuisine] = useState('');

  useEffect(() => {
    if (existingRecipe) {
      setFormData({
        title: existingRecipe.title || '',
        image: existingRecipe.image || '',
        readyInMinutes: existingRecipe.readyInMinutes || '',
        cuisines: existingRecipe.cuisines || [],
        instructions: existingRecipe.instructions || '',
        extendedIngredients: existingRecipe.extendedIngredients || [],
      });
    } else {
      navigate('/recipes');
    }
  }, [existingRecipe, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddIngredient = () => {
    if (currentIngredient.trim()) {
      setFormData({
        ...formData,
        extendedIngredients: [
          ...formData.extendedIngredients,
          { original: currentIngredient.trim() },
        ],
      });
      setCurrentIngredient('');
    }
  };

  const handleRemoveIngredient = (index) => {
    setFormData({
      ...formData,
      extendedIngredients: formData.extendedIngredients.filter((_, i) => i !== index),
    });
  };

  const handleAddCuisine = () => {
    if (currentCuisine.trim() && !formData.cuisines.includes(currentCuisine.trim())) {
      setFormData({
        ...formData,
        cuisines: [...formData.cuisines, currentCuisine.trim()],
      });
      setCurrentCuisine('');
    }
  };

  const handleRemoveCuisine = (index) => {
    setFormData({
      ...formData,
      cuisines: formData.cuisines.filter((_, i) => i !== index),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error('Please enter a recipe title');
      return;
    }

    if (formData.extendedIngredients.length === 0) {
      toast.error('Please add at least one ingredient');
      return;
    }

    if (!formData.instructions.trim()) {
      toast.error('Please enter cooking instructions');
      return;
    }

    try {
      const recipe = {
        ...formData,
        id: existingRecipe.id,
        readyInMinutes: parseInt(formData.readyInMinutes) || 30,
      };

      await updateCustomRecipe(id, recipe);
      toast.success('Recipe updated successfully!');
      navigate('/recipes');
    } catch (error) {
      toast.error('Failed to update recipe');
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-4xl font-bold text-rustic-dark mb-8 font-serif">Edit Recipe</h1>

        <form onSubmit={handleSubmit} className="bg-rustic-beige bg-opacity-90 rounded-xl shadow-md p-8 border border-rustic-brown">
          <div className="mb-6">
            <label className="block text-rustic-dark font-semibold mb-2">Recipe Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="e.g., Spaghetti Carbonara"
              className="w-full px-4 py-2 border border-rustic-brown rounded-lg focus:ring-2 focus:ring-rustic-brown focus:border-transparent outline-none bg-rustic-beige bg-opacity-50"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-rustic-dark font-semibold mb-2">Image URL</label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleInputChange}
              placeholder="https://example.com/image.jpg"
              className="w-full px-4 py-2 border border-rustic-brown rounded-lg focus:ring-2 focus:ring-rustic-brown focus:border-transparent outline-none bg-rustic-beige bg-opacity-50"
            />
          </div>

          <div className="mb-6">
            <label className="block text-rustic-dark font-semibold mb-2">Prep Time (minutes)</label>
            <input
              type="number"
              name="readyInMinutes"
              value={formData.readyInMinutes}
              onChange={handleInputChange}
              placeholder="30"
              min="1"
              className="w-full px-4 py-2 border border-rustic-brown rounded-lg focus:ring-2 focus:ring-rustic-brown focus:border-transparent outline-none bg-rustic-beige bg-opacity-50"
            />
          </div>

          <div className="mb-6">
            <label className="block text-rustic-dark font-semibold mb-2">Cuisines</label>
            <div className="flex space-x-2 mb-3">
              <input
                type="text"
                value={currentCuisine}
                onChange={(e) => setCurrentCuisine(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddCuisine())}
                placeholder="e.g., Italian"
                className="flex-1 px-4 py-2 border border-rustic-brown rounded-lg focus:ring-2 focus:ring-rustic-brown focus:border-transparent outline-none bg-rustic-beige bg-opacity-50"
              />
              <button
                type="button"
                onClick={handleAddCuisine}
                className="bg-rustic-brown text-rustic-beige px-4 py-2 rounded-lg hover:bg-rustic-dark transition-colors"
              >
                <FaPlus />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.cuisines.map((cuisine, index) => (
                <span
                  key={index}
                  className="bg-rustic-brown text-rustic-beige px-3 py-1 rounded-full flex items-center space-x-2"
                >
                  <span>{cuisine}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveCuisine(index)}
                    className="text-rustic-beige hover:text-rustic-beige"
                  >
                    <FaTrash className="text-xs" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-rustic-dark font-semibold mb-2">Ingredients *</label>
            <div className="flex space-x-2 mb-3">
              <input
                type="text"
                value={currentIngredient}
                onChange={(e) => setCurrentIngredient(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddIngredient())}
                placeholder="e.g., 2 cups flour"
                className="flex-1 px-4 py-2 border border-rustic-brown rounded-lg focus:ring-2 focus:ring-rustic-brown focus:border-transparent outline-none bg-rustic-beige bg-opacity-50"
              />
              <button
                type="button"
                onClick={handleAddIngredient}
                className="bg-rustic-brown text-rustic-beige px-4 py-2 rounded-lg hover:bg-rustic-dark transition-colors"
              >
                <FaPlus />
              </button>
            </div>
            <ul className="space-y-2">
              {formData.extendedIngredients.map((ingredient, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between bg-rustic-beige bg-opacity-50 px-4 py-2 rounded-lg border border-rustic-brown"
                >
                  <span className="text-rustic-dark">{ingredient.original}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveIngredient(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FaTrash />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-6">
            <label className="block text-rustic-dark font-semibold mb-2">Instructions *</label>
            <textarea
              name="instructions"
              value={formData.instructions}
              onChange={handleInputChange}
              placeholder="Describe the cooking steps..."
              rows="8"
              className="w-full px-4 py-2 border border-rustic-brown rounded-lg focus:ring-2 focus:ring-rustic-brown focus:border-transparent outline-none resize-none bg-rustic-beige bg-opacity-50"
              required
            />
          </div>

          <div className="flex space-x-4">
            <button
              type="submit"
              className="flex-1 bg-rustic-brown text-rustic-beige py-3 rounded-lg hover:bg-rustic-dark transition-colors font-semibold"
            >
              Update Recipe
            </button>
            <button
              type="button"
              onClick={() => navigate('/recipes')}
              className="px-6 py-3 border border-rustic-brown rounded-lg hover:bg-rustic-beige hover:bg-opacity-50 transition-colors font-semibold text-rustic-brown"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditRecipe;

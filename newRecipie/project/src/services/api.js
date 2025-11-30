import axios from 'axios';

const SPOONACULAR_API_KEY = '3203eb0ccced415a983750f633e07707';
const SPOONACULAR_BASE_URL = 'https://api.spoonacular.com';
const JSON_SERVER_URL = 'http://localhost:3001';

export const spoonacularAPI = axios.create({
  baseURL: SPOONACULAR_BASE_URL,
  params: {
    apiKey: SPOONACULAR_API_KEY,
  },
});

export const localAPI = axios.create({
  baseURL: JSON_SERVER_URL,
});

export const searchRecipes = async (query = '', cuisine = '', type = '') => {
  try {
    const params = {
      query,
      cuisine,
      type,
      number: 12,
      addRecipeInformation: true,
    };
    const response = await spoonacularAPI.get('/recipes/complexSearch', { params });
    return response.data.results;
  } catch (error) {
    console.error('Error searching recipes:', error);
    throw error;
  }
};

export const getRecipeDetails = async (id) => {
  try {
    const response = await spoonacularAPI.get(`/recipes/${id}/information`);
    return response.data;
  } catch (error) {
    console.error('Error fetching recipe details:', error);
    throw error;
  }
};

export const getFavorites = async () => {
  try {
    const response = await localAPI.get('/favorites');
    return response.data;
  } catch (error) {
    console.error('Error fetching favorites:', error);
    throw error;
  }
};

export const addFavorite = async (recipe) => {
  try {
    const response = await localAPI.post('/favorites', recipe);
    return response.data;
  } catch (error) {
    console.error('Error adding favorite:', error);
    throw error;
  }
};

export const removeFavorite = async (id) => {
  try {
    await localAPI.delete(`/favorites/${id}`);
  } catch (error) {
    console.error('Error removing favorite:', error);
    throw error;
  }
};

export const getCustomRecipes = async () => {
  try {
    const response = await localAPI.get('/customRecipes');
    return response.data;
  } catch (error) {
    console.error('Error fetching custom recipes:', error);
    throw error;
  }
};

export const addCustomRecipe = async (recipe) => {
  try {
    const response = await localAPI.post('/customRecipes', recipe);
    return response.data;
  } catch (error) {
    console.error('Error adding custom recipe:', error);
    throw error;
  }
};

export const updateCustomRecipe = async (id, recipe) => {
  try {
    const response = await localAPI.put(`/customRecipes/${id}`, recipe);
    return response.data;
  } catch (error) {
    console.error('Error updating custom recipe:', error);
    throw error;
  }
};

export const deleteCustomRecipe = async (id) => {
  try {
    await localAPI.delete(`/customRecipes/${id}`);
  } catch (error) {
    console.error('Error deleting custom recipe:', error);
    throw error;
  }
};

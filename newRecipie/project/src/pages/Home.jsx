import { useNavigate } from 'react-router-dom';
import { FaUtensils, FaHeart, FaPlus, FaSearch } from 'react-icons/fa';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-rustic-dark mb-4 font-serif">
            Discover Amazing Recipes
          </h1>
          <p className="text-xl text-rustic-brown mb-8">
            Explore thousands of delicious recipes from around the world
          </p>
          <button
            onClick={() => navigate('/recipes')}
            className="bg-rustic-brown text-rustic-beige px-8 py-4 rounded-full text-lg font-semibold hover:bg-rustic-dark transition-colors shadow-lg hover:shadow-xl"
          >
            Start Exploring
          </button>
        </div>

        <div className="cursor-pointer
 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          <div className="bg-[#f7e9d3] rounded-xl shadow-md shadow-[#8c5a2b]/40 p-6 text-center hover:shadow-xl transition-shadow border border-[#d2b48c]">
            <div className="bg-rustic-brown w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaSearch className="text-rustic-beige text-2xl" />
            </div>
            <h3 className="text-xl font-semibold text-[#5b3a1e] mb-2 font-serif">Search Recipes</h3>
            <p className="text-[#5b3a1e]">
              Find recipes by name, cuisine, or meal type
            </p>
          </div>

          <div className="bg-[#f7e9d3] rounded-xl shadow-md shadow-[#8c5a2b]/40 p-6 text-center hover:shadow-xl transition-shadow border border-[#d2b48c]">
            <div className="bg-rustic-brown w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaUtensils className="text-rustic-beige text-2xl" />
            </div>
            <h3 className="text-xl font-semibold text-[#5b3a1e] mb-2 font-serif">Browse Collection</h3>
            <p className="text-[#5b3a1e]">
              Explore our extensive recipe database
            </p>
          </div>

          <div className="bg-[#f7e9d3] rounded-xl shadow-md shadow-[#8c5a2b]/40 p-6 text-center hover:shadow-xl transition-shadow border border-[#d2b48c]">
            <div className="bg-rustic-brown w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaPlus className="text-rustic-beige text-2xl" />
            </div>
            <h3 className="text-xl font-semibold text-[#5b3a1e] mb-2 font-serif">Add Your Own</h3>
            <p className="text-[#5b3a1e]">
              Share your favorite recipes with others
            </p>
          </div>

          <div className="bg-[#f7e9d3] rounded-xl shadow-md shadow-[#8c5a2b]/40 p-6 text-center hover:shadow-xl transition-shadow border border-[#d2b48c]">
            <div className="bg-rustic-brown w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaHeart className="text-rustic-beige text-2xl" />
            </div>
            <h3 className="text-xl font-semibold text-[#5b3a1e] mb-2 font-serif">Save Favorites</h3>
            <p className="text-[#5b3a1e]">
              Keep track of recipes you love
            </p>
          </div>
        </div>

        <div className="mt-16 bg-rustic-beige bg-opacity-90 rounded-xl shadow-md p-8 max-w-4xl mx-auto border border-rustic-brown">
          <h2 className="text-3xl font-bold text-rustic-dark mb-4 text-center font-serif">
            Welcome to My Cookbook
          </h2>
          <p className="text-rustic-brown text-center leading-relaxed">
            Your ultimate destination for discovering, creating, and sharing incredible recipes.
            Whether you're a beginner cook or a seasoned chef, My Cookbook provides you with
            access to thousands of recipes from various cuisines around the world. Search by
            ingredients, cuisine type, or meal category. Save your favorites and create your
            own custom recipes to share with the community.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;

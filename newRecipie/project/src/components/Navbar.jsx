import { Link, NavLink } from 'react-router-dom';
import { FaHome, FaUtensils, FaPlus, FaHeart } from 'react-icons/fa';

function Navbar() {
  return (
    <nav className="bg-rustic-beige bg-opacity-90 shadow-md sticky top-0 z-50 border-b border-rustic-brown">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <FaUtensils className="text-rustic-brown text-2xl" />
            <span className="text-2xl font-bold text-rustic-dark font-serif">CookBook</span>
          </Link>

          <div className="flex space-x-1">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-rustic-brown text-rustic-beige'
                    : 'text-rustic-brown hover:bg-rustic-beige hover:bg-opacity-50'
                }`
              }
            >
              <FaHome />
              <span className="hidden sm:inline">Home</span>
            </NavLink>

            <NavLink
              to="/recipes"
              className={({ isActive }) =>
                `flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-rustic-brown text-rustic-beige'
                    : 'text-rustic-brown hover:bg-rustic-beige hover:bg-opacity-50'
                }`
              }
            >
              <FaUtensils />
              <span className="hidden sm:inline">Recipes</span>
            </NavLink>

            <NavLink
              to="/add-recipe"
              className={({ isActive }) =>
                `flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-rustic-brown text-rustic-beige'
                    : 'text-rustic-brown hover:bg-rustic-beige hover:bg-opacity-50'
                }`
              }
            >
              <FaPlus />
              <span className="hidden sm:inline">Add Recipe</span>
            </NavLink>

            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                `flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-rustic-brown text-rustic-beige'
                    : 'text-rustic-brown hover:bg-rustic-beige hover:bg-opacity-50'
                }`
              }
            >
              <FaHeart />
              <span className="hidden sm:inline">Favorites</span>
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

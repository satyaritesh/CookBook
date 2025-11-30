import { useState } from 'react';
import { FaSearch } from 'react-icons/fa';

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [type, setType] = useState('');

  const cuisines = [
    'African', 'American', 'British', 'Cajun', 'Caribbean', 'Chinese',
    'Eastern European', 'European', 'French', 'German', 'Greek', 'Indian',
    'Irish', 'Italian', 'Japanese', 'Jewish', 'Korean', 'Latin American',
    'Mediterranean', 'Mexican', 'Middle Eastern', 'Nordic', 'Southern',
    'Spanish', 'Thai', 'Vietnamese'
  ];

  const types = [
    'main course', 'side dish', 'dessert', 'appetizer', 'salad',
    'bread', 'breakfast', 'soup', 'beverage', 'sauce', 'snack'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ query, cuisine, type });
  };

  const handleReset = () => {
    setQuery('');
    setCuisine('');
    setType('');
    onSearch({ query: '', cuisine: '', type: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-rustic-beige bg-opacity-90 rounded-xl shadow-md p-6 mb-8 border border-rustic-brown">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-rustic-brown" />
            <input
              type="text"
              placeholder="Search recipes..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-rustic-brown rounded-lg focus:ring-2 focus:ring-rustic-brown focus:border-transparent outline-none bg-rustic-beige bg-opacity-50"
            />
          </div>
        </div>

        <div>
          <select
            value={cuisine}
            onChange={(e) => setCuisine(e.target.value)}
            className="w-full px-4 py-2 border border-rustic-brown rounded-lg focus:ring-2 focus:ring-rustic-brown focus:border-transparent outline-none bg-rustic-beige bg-opacity-50"
          >
            <option value="">All Cuisines</option>
            {cuisines.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full px-4 py-2 border border-rustic-brown rounded-lg focus:ring-2 focus:ring-rustic-brown focus:border-transparent outline-none bg-rustic-beige bg-opacity-50"
          >
            <option value="">All Types</option>
            {types.map((t) => (
              <option key={t} value={t}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex space-x-3 mt-4">
        <button
          type="submit"
          className="flex-1 bg-rustic-brown text-rustic-beige py-2 px-6 rounded-lg hover:bg-rustic-dark transition-colors font-medium"
        >
          Search
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="px-6 py-2 border border-rustic-brown rounded-lg hover:bg-rustic-beige hover:bg-opacity-50 transition-colors font-medium text-rustic-brown"
        >
          Reset
        </button>
      </div>
    </form>
  );
}

export default SearchBar;

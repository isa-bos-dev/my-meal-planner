'use client'; 

import { useState } from 'react'; 

// Define a type for the recipe structure
type Recipe = {
  recipe: {
    label: string;
    uri: string;
    image: string;
  };
};

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    setRecipes([]);

    try {
      const response = await fetch(`/api/search?q=${searchTerm}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setRecipes(data.hits || []);
    } catch (error) {
      console.error("Failed to fetch recipes:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold text-secondary mb-6">Search for Recipes</h1>

      {/* --- Search Form --- */}
      <form onSubmit={handleSearch} className="flex w-full max-w-lg mx-auto">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="e.g., vegetarian pasta"
          className="flex-grow p-2 rounded-l-md text-black focus:outline-none focus:ring-2 focus:ring-primary bg-white"
        />
        <button 
          type="submit" 
          className="p-2 bg-primary rounded-r-md hover:bg-accent transition-colors duration-200 text-secondary font-medium cursor-pointer"
          disabled={isLoading}
        >
          {isLoading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {/* --- Results Section --- */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map((item) => (
          <div key={item.recipe.uri} className="p-4 rounded-lg bg-gray-800 border border-gray-700">
            <h2 className="text-xl font-bold text-accent">{item.recipe.label}</h2>
            {/* We will add images and more details here later */}
          </div>
        ))}
      </div>
    </div>
  );
}
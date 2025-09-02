import React, { useState } from "react";
import RecipeCard from "./RecipeCard";
import RecipeDetail from "./RecipeDetail";
import './App.css';


export default function App() {
  const [query, setQuery] = useState("");
  const [meals, setMeals] = useState([]);
  const [selectedMeal, setSelectedMeal] = useState(null);

  const searchMeals = async () => {
    if (!query) return;
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );
    const data = await res.json();
    setMeals(data.meals || []);
    setSelectedMeal(null);
  };

  return (
    <div className="app">
      <h1>🍲 Recipe Finder</h1>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search recipes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={searchMeals}>Search</button>
      </div>

      <div className="recipes">
        {meals.map((meal) => (
          <RecipeCard key={meal.idMeal} meal={meal} onClick={() => setSelectedMeal(meal.idMeal)} />
        ))}
      </div>

      {selectedMeal && <RecipeDetail id={selectedMeal} onClose={() => setSelectedMeal(null)} />}
    </div>
  );
}

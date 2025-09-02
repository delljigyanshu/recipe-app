import React from "react";

export default function RecipeCard({ meal, onClick }) {
  return (
    <div className="recipe-card" onClick={onClick}>
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <h3>{meal.strMeal}</h3>
      <p>{meal.strArea} - {meal.strCategory}</p>
    </div>
  );
}

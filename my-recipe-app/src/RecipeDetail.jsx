import React, { useEffect, useState } from "react";

export default function RecipeDetail({ id, onClose }) {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((res) => res.json())
      .then((data) => setDetails(data.meals[0]));
  }, [id]);

  if (!details) return <div className="recipe-detail">Loading…</div>;

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = details[`strIngredient${i}`];
    const amt = details[`strMeasure${i}`];
    if (ing) ingredients.push(`${amt} ${ing}`);
  }

  return (
    <div className="recipe-detail">
      <button className="close-btn" onClick={onClose}>Close</button>
      <h2>{details.strMeal}</h2>
      <img src={details.strMealThumb} alt={details.strMeal} />
      <h3>Instructions</h3>
      <p>{details.strInstructions}</p>
      <h3>Ingredients</h3>
      <ul>
        {ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
      </ul>
      {details.strYoutube && (
        <a
          href={details.strYoutube}
          target="_blank"
          rel="noopener noreferrer"
        >▶ Watch on YouTube</a>
      )}
    </div>
  );
}

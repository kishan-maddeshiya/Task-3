// RecipeCard.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/global.css";

const RecipeCard = ({ recipe }) => {
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
  const savedRecipes = JSON.parse(localStorage.getItem("favorites")) || [];
  setIsSaved(savedRecipes.some((r) => r.id === recipe.id));
}, [recipe.id]);

  // const toggleFavorite = () => setIsFavorite(!isFavorite);
  const handleSave = () => {
  // get existing saved recipes
  let savedRecipes = JSON.parse(localStorage.getItem("favorites")) || [];

  if (isSaved) {
    // remove if already saved
    savedRecipes = savedRecipes.filter((r) => r.id !== recipe.id);
    setIsSaved(false);
  } else {
    // add recipe to saved
    savedRecipes.push(recipe);
    setIsSaved(true);
  }

  // save updated list back to localStorage
  localStorage.setItem("favorites", JSON.stringify(savedRecipes));
};


  return (
    <article className="card">
      <img
        src={recipe.image}
        alt={recipe.title}
        className="thumb"
        loading="lazy"
      />

      <div className="card-body">
        <h3>{recipe.title}</h3>

        <div className="meta">
          <span>⏱ {recipe.readyInMinutes ? recipe.readyInMinutes : "N/A"} min</span>
          <span>🍽 {recipe.servings ? recipe.servings : "N/A"} servings</span>
        </div>

        <div className="actions">
          <button
            className={`action-btn fav ${isSaved ? "active" : ""}`}
            onClick={handleSave}
          >
            {isSaved ? "★ Saved" : "☆ Save"}
          </button>

          <button className="action-btn">
            <Link to={`/recipe/${recipe.id}`} className="view-link">
              View</Link>
          </button>

        </div>
      </div>
    </article>
  );
};

export default RecipeCard;

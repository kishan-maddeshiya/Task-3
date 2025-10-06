import React, { useEffect, useState } from "react";
import RecipeCard from "./RecipeCard";
import "../styles/global.css";

const SavedRecipes = () => {
  const [saved, setSaved] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setSaved(stored);
  }, []);

  return (
    <div className="saved-recipes-page">
      <h2>⭐ My Saved Recipes</h2>
      {saved.length === 0 ? (
        <p>No recipes saved yet.</p>
      ) : (
        <div className="grid">
          {saved.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedRecipes;

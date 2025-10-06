
import React from "react";
import RecipeCard from "./RecipeCard";
import '../styles/global.css';

const RecipeGrid = ({ recipes }) => {
  if (!recipes || recipes.length === 0) {
    return <p>No recipes available</p>;
  }

  return (
    <section className="grid">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </section>
  );
};

export default RecipeGrid;

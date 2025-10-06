import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "../styles/global.css";

const API_KEY = "5fcf39b217704ec691cb15eb4c753ebc";

const RecipeDetail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

 useEffect(() => {
  const fetchDetails = async () => {
    try {
      const res = await axios.get(
        `https://api.spoonacular.com/recipes/${id}/information?apiKey=${API_KEY}`
      );
      setRecipe(res.data);
    } catch (err) {
      console.error("API failed, using local data...", err);

      try {
        const mockRes = await fetch("/recipes.json");
        const mockData = await mockRes.json();
        const localRecipe = mockData.results.find(
          (r) => String(r.id) === id
        );
        setRecipe(localRecipe);
      } catch (jsonErr) {
        console.error("Local data fetch failed:", jsonErr);
      }
    }
  };
  fetchDetails();
}, [id]);


  if (!recipe) return <p className="loading-text">Loading...</p>;

  return (
    <div className="detail">
      {/* Left Column */}
      <div>
        <img src={recipe.image} alt={recipe.title} />
        <div className="detail-info">
          <p>⏱ {recipe.readyInMinutes} min</p>
          <p>🍽 {recipe.servings} servings</p>
        </div>
      </div>

      {/* Right Column */}
      <div>
        <h2>{recipe.title}</h2>

        <h3>Ingredients</h3>
        <ul>
          {recipe.extendedIngredients ? (
            recipe.extendedIngredients.map((ing) => (
              <li key={ing.id}>{ing.original}</li>
            ))
          ) : recipe.ingredients ? (
            recipe.ingredients.map((ing, index) => <li key={index}>{ing}</li>)
          ) : (
            <li>No ingredients available</li>
          )}
        </ul>

        <h3>Instructions</h3>
        {recipe.instructions ? (
          <div
            className="instructions"
            dangerouslySetInnerHTML={{ __html: recipe.instructions }}
          />
        ) : recipe.steps ? (
          <ol>
            {recipe.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        ) : (
          <p>No instructions available</p>
        )}
      </div>
    </div>
  );
};

export default RecipeDetail;

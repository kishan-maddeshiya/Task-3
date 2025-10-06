import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import RecipeGrid from "./components/RecipeGrid";
import RecipeDetail from "./components/RecipeDetail";
import SavedRecipes from "./components/SavedRecipes";
import MealPlanner from "./components/MealPlanner";
import About from "./pages/About";
import axios from "axios";

const App = () => {
  const [recipes, setRecipes] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const API_KEY = "5fcf39b217704ec691cb15eb4c753ebc";

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await axios.get(
          `https://api.spoonacular.com/recipes/complexSearch?query=paneer&number=6&apiKey=${API_KEY}`
        );
        // console.log("Loaded from API");
        setRecipes(response.data.results);
        setFiltered(response.data.results);
      } catch (err) {
        // console.error("API failed, loading mock data...", err);

        try {
          const mockRes = await fetch("/recipes.json");
          const mockData = await mockRes.json();
          // console.log("Loaded from mock data");
          const fallback = mockData.results || mockData;
          setRecipes(fallback);
          setFiltered(fallback);
        } catch (mockErr) {
          // console.error("Failed to load mock data too!", mockErr);
        }
      }
    };
    fetchRecipes();
  }, []);

  const handleSearch = (query) => {
    const lower = query.toLowerCase();
    const filteredRecipes = recipes.filter((r) =>
      r.title.toLowerCase().includes(lower)
    );
    setFiltered(filteredRecipes);
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <SearchBar onSearch={handleSearch} />
              <RecipeGrid recipes={filtered} />
              <MealPlanner recipes={filtered} />
            </>
          }
        />
        <Route path="/recipe/:id" element={<RecipeDetail />} />
        <Route path="/saved" element={<SavedRecipes />} />
        <Route path="/meal-planner" element={<MealPlanner recipes={recipes} />} />
        <Route path="/about" element={<About />} />

      </Routes>
    </Router>
  );
};

export default App;

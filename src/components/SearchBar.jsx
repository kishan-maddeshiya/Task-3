import React, { useState } from "react";
import '../styles/global.css';


const SearchBar = ({ onSearch }) => {
    const [query, setQuery] = useState("")

    const handleChange = (e) => {
        const value = e.target.value
        setQuery(value);
        onSearch(value);
    }
    return (
        <div className="searchbar">
            <input
                className="input"
                type="text"
                value={query}
                onChange={handleChange}
                placeholder="Search recipes by name, ingredient, or cuisine..." />
            <button className="btn">Search</button>
        </div>
    );
};


export default SearchBar;
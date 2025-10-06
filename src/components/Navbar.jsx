import React, { useState } from "react";
import '../styles/global.css';


const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);


    const toggleMenu = () => setMobileOpen(!mobileOpen);


    return (
        <header className="header">
            <div className="logo">PlanMyPlate</div>
            <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle menu">
                ☰
            </button>
            <nav className={`navlinks ${mobileOpen ? 'open' : ''}`} aria-label="main navigation">
                <a className="navlink" href="/">Home</a>
                <a className="navlink" href="/saved">My Recipes</a>
                <a className="navlink" href="/meal-planner">Meal Planner</a>
                <a className="navlink" href="/about">About</a>
            </nav>
        </header>
    );
};


export default Navbar;
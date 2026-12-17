import { useState } from 'react'
import './App.css'

import Login from './Login'
import Signup from './Signup'
import Preferences from './Preferences'
import Results from './Results'

// =====================================
// INTERIOR DESIGN CATEGORIES
// =====================================

const categories = [
  {
    id: 'house',
    name: 'House Interior',
    description:
      'Beautiful designs for living rooms, bedrooms, kitchens and dining spaces.',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&auto=format&fit=crop&q=80'
  },
  {
    id: 'hospital',
    name: 'Hospital Interior',
    description:
      'Comfortable and functional healthcare interior spaces.',
    image:
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=900&auto=format&fit=crop&q=80'
  },
  {
    id: 'hotel',
    name: 'Hotel Interior',
    description:
      'Elegant hotel rooms, reception areas and luxury spaces.',
    image:
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900&auto=format&fit=crop&q=80'
  }
]

// =====================================
// CATEGORY CARDS COMPONENT
// =====================================

function CategoryCards({ onSelect }) {
  return (
    <div className="category-container">

      {categories.map((category) => (
        <div
          className="category-card"
          key={category.id}
        >

          <div className="category-image-wrapper">
            <img
              src={category.image}
              alt={category.name}
            />
          </div>

          <div className="category-info">

            <h2>{category.name}</h2>

            <p>{category.description}</p>

            <button
              onClick={() => onSelect(category)}
            >
              Explore Designs →
            </button>

          </div>

        </div>
      ))}

    </div>
  )
}

// =====================================
// MAIN APP COMPONENT
// =====================================

function App() {

  const [showLogin, setShowLogin] = useState(false)
  const [showSignup, setShowSignup] = useState(false)
  const [showPreferences, setShowPreferences] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [showCategories, setShowCategories] = useState(false)

  const [selectedCategory, setSelectedCategory] = useState(null)
  const [userPreferences, setUserPreferences] = useState(null)

  // =====================================
  // SELECT CATEGORY
  // =====================================

  const handleCategorySelect = (category) => {
    setSelectedCategory(category)
    setShowCategories(false)
    setShowLogin(true)
  }

  // =====================================
  // SUBMIT PREFERENCES
  // =====================================

  const handlePreferenceSubmit = (preferences) => {
    setUserPreferences(preferences)
    setShowPreferences(false)
    setShowResults(true)
  }

  // =====================================
  // RESULTS PAGE
  // =====================================

  if (showResults && userPreferences) {
    return (
      <Results
        preferences={userPreferences}
        category={selectedCategory}
        onBack={() => {
          setShowResults(false)
          setShowPreferences(true)
        }}
      />
    )
  }

  // =====================================
  // PREFERENCES PAGE
  // =====================================

  if (showPreferences) {
    return (
      <Preferences
        category={selectedCategory}
        onBack={() => {
          setShowPreferences(false)
          setShowCategories(true)
        }}
        onSubmit={handlePreferenceSubmit}
      />
    )
  }

  // =====================================
  // SIGNUP PAGE
  // =====================================

  if (showSignup) {
    return (
      <Signup
        onBack={() => setShowSignup(false)}
        onLogin={() => {
          setShowSignup(false)
          setShowLogin(true)
        }}
      />
    )
  }

  // =====================================
  // LOGIN PAGE
  // =====================================

  if (showLogin) {
    return (
      <Login
        onBack={() => {
          setShowLogin(false)
          setShowCategories(true)
        }}
        onSignup={() => {
          setShowLogin(false)
          setShowSignup(true)
        }}
        onLoginSuccess={() => {
          setShowLogin(false)
          setShowPreferences(true)
        }}
      />
    )
  }

  // =====================================
  // CATEGORY SELECTION PAGE
  // =====================================

  if (showCategories) {
    return (
      <div className="app">

        <nav className="navbar">

          <h2 className="logo">
            Interior<span>Space</span>
          </h2>

          <div className="nav-links">

            <button
              className="nav-login"
              onClick={() => setShowCategories(false)}
            >
              Back to Home
            </button>

          </div>

        </nav>

        <section className="category-section">

          <p className="section-tag">
            EXPLORE OUR COLLECTION
          </p>

          <h1>Choose Your Interior Category</h1>

          <p className="section-description">
            Select the type of space you want to design.
          </p>

          <CategoryCards
            onSelect={handleCategorySelect}
          />

        </section>

      </div>
    )
  }

  // =====================================
  // HOME PAGE
  // =====================================

  return (
    <div className="app">

      {/* NAVIGATION BAR */}

      <nav className="navbar">

        <h2 className="logo">
          Interior<span>Space</span>
        </h2>

        <div className="nav-links">

          <a href="#home">Home</a>

          <a href="#rooms">Categories</a>

          <a href="#about">About</a>

          <button
            className="nav-login"
            onClick={() => setShowLogin(true)}
          >
            Login
          </button>

        </div>

      </nav>

      {/* HERO SECTION */}

      <section className="hero" id="home">

        <div className="hero-content">

          <p className="hero-tag">
            DESIGN YOUR DREAM SPACE
          </p>

          <h1>
            Create a Space That
            <br />
            Reflects Your Style
          </h1>

          <p>
            Discover beautiful interior designs tailored
            to your space, preferences and budget.
          </p>

          <button
            className="hero-button"
            onClick={() => setShowCategories(true)}
          >
            Explore Categories
          </button>

        </div>

      </section>

      {/* THREE CATEGORY CARDS */}

      <section className="rooms-section" id="rooms">

        <p className="section-tag">
          OUR DESIGN CATEGORIES
        </p>

        <h2>
          Explore Interior Design Solutions
        </h2>

        <p className="section-description">
          From homes to hotels and healthcare spaces,
          discover designs for every environment.
        </p>

        <CategoryCards
          onSelect={handleCategorySelect}
        />

      </section>

      {/* ABOUT SECTION */}

      <section className="about-section" id="about">

        <p className="section-tag">
          ABOUT OUR PROJECT
        </p>

        <h2>
          Interior Design Made Simple
        </h2>

        <p>
          Our Interior Design Recommendation System helps users
          discover suitable designs based on their space,
          dimensions, preferred style, colour choices and budget.
        </p>

      </section>

      {/* FOOTER */}

      <footer className="footer">

        <h3>InteriorSpace</h3>

        <p>
          Design your space. Reflect your style.
        </p>

        <p>
          © 2026 Interior Design Recommendation System
        </p>

      </footer>

    </div>
  )
}

export default App

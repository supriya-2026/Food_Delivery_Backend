
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  Star,
  Plus,
  Truck,
  Clock,
  ShieldCheck,
  Utensils,
} from "lucide-react";

import axios from "axios";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";

// Food Categories

const categories = [
  { name: "All", emoji: "🍽️" },
  { name: "Pizza", emoji: "🍕" },
  { name: "Burger", emoji: "🍔" },
  { name: "Biryani", emoji: "🍛" },
  { name: "Chinese", emoji: "🍜" },
  { name: "Desserts", emoji: "🍰" },
];

// Sample Food Data

const sampleFoods = [
  {
    _id: "1",
    name: "Cheese Pizza",
    category: "Pizza",
    price: 249,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591",
  },
  {
    _id: "2",
    name: "Classic Burger",
    category: "Burger",
    price: 149,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
  },
  {
    _id: "3",
    name: "Chicken Biryani",
    category: "Biryani",
    price: 199,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1633945274405-b6c8069047b0",
  },
  {
    _id: "4",
    name: "Hakka Noodles",
    category: "Chinese",
    price: 179,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1585032226651-759b368d7246",
  },
];

function Home() {
  const [foods, setFoods] = useState(sampleFoods);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();

  // Fetch Food From Backend

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/foods"
        );

        const data = response.data;

        const foodList =
          data.foods ||
          data.data ||
          data.products ||
          data;

        if (Array.isArray(foodList) && foodList.length > 0) {
          setFoods(foodList);
        }
      } catch (error) {
        console.log(
          "Backend food API unavailable. Showing sample data.",
          error.response?.data || error.message
        );
      } finally {
        setLoading(false);
      }
    };

    fetchFoods();
  }, []);

  // Filter Foods

  const filteredFoods =
    selectedCategory === "All"
      ? foods
      : foods.filter(
          (food) =>
            food.category?.toLowerCase() ===
            selectedCategory.toLowerCase()
        );

  // Add To Cart

  const handleAddToCart = (food) => {
    addToCart(food);
    alert(`${food.name} added to cart successfully!`);
  };

  return (
    <>
      <Navbar />

      <main>

        {/* HERO SECTION */}

        <section className="hero">

          <div className="hero-content">

            <span className="hero-tag">
              <Truck size={16} />
              Fast delivery at your doorstep
            </span>

            <h1>
              Delicious food,
              <br />
              <span>delivered fast.</span>
            </h1>

            <p>
              Order your favorite meals from the best
              restaurants around you. Fresh, tasty and
              delivered with love.
            </p>

            <div className="hero-buttons">

              <Link to="/menu" className="primary-btn">
                Order Now
                <ArrowRight size={18} />
              </Link>

              <Link to="/menu" className="secondary-btn">
                Explore Menu
              </Link>

            </div>

            <div className="hero-features">

              <div>
                <Clock size={20} />
                <span>30 min delivery</span>
              </div>

              <div>
                <ShieldCheck size={20} />
                <span>Fresh & Safe</span>
              </div>

            </div>

          </div>

          <div className="hero-image">

            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
              alt="Delicious food"
            />

            <div className="delivery-card">

              <span className="delivery-icon">🛵</span>

              <div>
                <strong>Fast Delivery</strong>
                <small>At your doorstep</small>
              </div>

            </div>

          </div>

        </section>

        {/* FOOD CATEGORIES */}

        <section
          className="categories-section"
          id="categories"
        >

          <div className="section-heading">

            <div>
              <span className="section-label">
                Explore
              </span>

              <h2>Food Categories</h2>
            </div>

          </div>

          <div className="categories-list">

            {categories.map((category) => (

              <button
                key={category.name}
                className={`category-card ${
                  selectedCategory === category.name
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setSelectedCategory(category.name)
                }
              >

                <span className="category-emoji">
                  {category.emoji}
                </span>

                <span>{category.name}</span>

              </button>

            ))}

          </div>

        </section>

        {/* POPULAR FOOD */}

        <section
          className="popular-section"
          id="popular"
        >

          <div className="section-heading">

            <div>
              <span className="section-label">
                Customer Favorites
              </span>

              <h2>Popular Dishes</h2>
            </div>

            <Link to="/menu" className="view-all">
              View All
              <ArrowRight size={17} />
            </Link>

          </div>

          {loading ? (
            <p className="no-food">Loading delicious food...</p>
          ) : (

            <div className="food-grid">

              {filteredFoods.map((food) => (

                <div className="food-card" key={food._id}>

                  <div className="food-image">

                    <img
                      src={
                        food.image ||
                        food.imageUrl ||
                        "https://images.unsplash.com/photo-1546549032-9571cd6b27df"
                      }
                      alt={food.name}
                    />

                    <span className="food-rating">
                      <Star
                        size={14}
                        fill="currentColor"
                      />

                      {food.rating || "4.5"}
                    </span>

                  </div>

                  <div className="food-info">

                    <span className="food-category">
                      {food.category}
                    </span>

                    <h3>{food.name}</h3>

                    <div className="food-bottom">

                      <strong>
                        ₹{food.price}
                      </strong>

                      <button
                        className="add-btn"
                        onClick={() => handleAddToCart(food)}
                        aria-label={`Add ${food.name} to cart`}
                      >
                        <Plus size={20} />
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          )}

          {!loading && filteredFoods.length === 0 && (
            <p className="no-food">
              No food found in this category.
            </p>
          )}

        </section>

        {/* WHY CHOOSE US */}

        <section className="categories-section">

          <div className="section-heading">
            <div>
              <span className="section-label">
                Our Service
              </span>

              <h2>Why Choose Speedy Eats?</h2>
            </div>
          </div>

          <div className="categories-list">

            <div className="category-card">
              <span className="category-emoji">🚀</span>
              <strong>Fast Delivery</strong>
              <small>Quick doorstep delivery</small>
            </div>

            <div className="category-card">
              <span className="category-emoji">🥗</span>
              <strong>Fresh Food</strong>
              <small>Freshly prepared meals</small>
            </div>

            <div className="category-card">
              <span className="category-emoji">💯</span>
              <strong>Best Quality</strong>
              <small>Quality you can trust</small>
            </div>

          </div>

        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer">

        <div className="logo">
          <Utensils size={24} />

          <span>
            Speedy<span className="logo-orange">Eats</span>
          </span>
        </div>

        <p>
          Good food, good mood. © 2026 Speedy Eats
        </p>

      </footer>

    </>
  );
}

export default Home;


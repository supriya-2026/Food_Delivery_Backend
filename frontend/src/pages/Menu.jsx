
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import {
  Search,
  ShoppingCart,
  SlidersHorizontal,
} from "lucide-react";

const sampleFoods = [
  {
    _id: "1",
    name: "Cheese Pizza",
    category: "Pizza",
    price: 249,
    image: 
  "https://images.unsplash.com/photo-1513104890138-7c749659a591",
  },
  {
    _id: "2",
    name: "Veg Burger",
    category: "Burger",
    price: 149,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
  },
  {
    _id: "3",
    name: "Chicken Biryani",
    category: "Biryani",
    price: 299,
    image:
      "https://images.unsplash.com/photo-1563379091339-03246963d96c",
  },
  {
    _id: "4",
    name: "French Fries",
    category: "Snacks",
    price: 99,
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877",
  },
  {
    _id: "5",
    name: "Chocolate Cake",
    category: "Dessert",
    price: 199,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
  },
  {
    _id: "6",
    name: "Veg Noodles",
    category: "Chinese",
    price: 179,
    image:
      "https://images.unsplash.com/photo-1585032226651-759b368d7246",
  },
];

function Menu() {
  const { addToCart } = useCart();

  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(1000);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/foods"
        );

        const data = response.data;

        const foodList = Array.isArray(data)
          ? data
          : data.foods || data.products || data.data || [];

        setFoods(foodList);
      } catch (error) {
        console.log("Food API error:", error.message);
        setFoods(sampleFoods);
      } finally {
        setLoading(false);
      }
    };

    fetchFoods();
  }, []);

  const categories = [
    "All",
    ...new Set(foods.map((food) => food.category).filter(Boolean)),
  ];

  const filteredFoods = useMemo(() => {
    return foods.filter((food) => {
      const foodName = food.name || food.title || "";

      const matchesSearch = foodName
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        food.category === selectedCategory;

      const matchesPrice = Number(food.price) <= maxPrice;

      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [foods, search, selectedCategory, maxPrice]);

  return (
    <>
      <Navbar />

      <section className="menu-page">
        <div className="menu-heading">
          <span className="menu-label">OUR MENU</span>
          <h1>Explore Our Delicious Food</h1>
          <p>Find your favourite food and order it online.</p>
        </div>

        <div className="menu-search">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search pizza, burger, biryani..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="menu-layout">
          <aside className="menu-sidebar">
            <h3>
              <SlidersHorizontal size={18} />
              Filters
            </h3>

            <div className="filter-group">
              <h4>Categories</h4>

              {categories.map((category) => (
                <button
                  key={category}
                  className={
                    selectedCategory === category
                      ? "category-btn active"
                      : "category-btn"
                  }
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="filter-group">
              <h4>Maximum Price</h4>

              <input
                type="range"
                min="0"
                max="1000"
                step="50"
                value={maxPrice}
                onChange={(e) =>
                  setMaxPrice(Number(e.target.value))
                }
              />

              <p className="price-value">
                Up to ₹{maxPrice}
              </p>
            </div>

            <button
              className="clear-filter"
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
                setMaxPrice(1000);
              }}
            >
              Clear Filters
            </button>
          </aside>

          <div className="menu-products">
            <div className="products-top">
              <h2>Our Food</h2>
              <span>{filteredFoods.length} items found</span>
            </div>

            {loading ? (
              <p className="menu-message">Loading food...</p>
            ) : filteredFoods.length === 0 ? (
              <p className="menu-message">
                No food found. Try another search or filter.
              </p>
            ) : (
              <div className="food-grid">
                {filteredFoods.map((food) => (
                  <div className="food-card" key={food._id}>
                    <img
                      src={food.image || food.imageUrl}
                      alt={food.name || food.title}
                    />

                    <div className="food-card-content">
                      <span className="food-category">
                        {food.category}
                      </span>

                      <h3>{food.name || food.title}</h3>

                      <div className="food-card-bottom">
                        <strong>₹{food.price}</strong>

                        <button
                          className="add-cart-btn"
                          onClick={() => addToCart(food)}
                        >
                          <ShoppingCart size={16} />
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default Menu;


import React, { useState } from "react";

import {
  LayoutDashboard,
  Package,
  Users,
  ShoppingBag,
  LogOut,
  Menu,
  X,
  DollarSign,
  TrendingUp,
  Bell,
  Search,
  CalendarDays,
  Clock,
  CheckCircle,
  ChefHat
} from "lucide-react";

import ManageProducts from "./ManageProducts";
import ManageCustomers from "./ManageCustomers";
import ManageOrders from "./ManageOrders";

import "./Admin.css";

function AdminDashboard() {
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");

  const menuItems = [
    { id: "dashboard", name: "Dashboard", icon: LayoutDashboard },
    { id: "products", name: "Manage Products", icon: Package },
    { id: "customers", name: "Manage Customers", icon: Users },
    { id: "orders", name: "Manage Orders", icon: ShoppingBag }
  ];

  // Demo data
  const recentOrders = [
    {
      id: "#ORD101",
      customer: "Rahul Sharma",
      food: "Chicken Burger",
      amount: 450,
      status: "Delivered"
    },
    {
      id: "#ORD102",
      customer: "Priya Das",
      food: "Veg Pizza",
      amount: 350,
      status: "Pending"
    },
    {
      id: "#ORD103",
      customer: "Amit Kumar",
      food: "Paneer Biryani",
      amount: 280,
      status: "Processing"
    },
    {
      id: "#ORD104",
      customer: "Sneha Patel",
      food: "French Fries",
      amount: 150,
      status: "Delivered"
    }
  ];

  const filteredOrders = recentOrders.filter((order) =>
    `${order.id} ${order.customer} ${order.food}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Dashboard content
  const renderDashboard = () => (
    <>
      <div className="welcome-section">
        <div>
          <span className="section-tag">OVERVIEW</span>
          <h1>Dashboard Overview</h1>
          <p>Welcome back! Here's what's happening today.</p>
        </div>

        <button className="date-filter">
          <CalendarDays size={17} />
          Last 7 Days
        </button>
      </div>

      {/* Statistics */}

      <div className="stats-container">

        <div className="stat-card">
          <div className="stat-card-top">
            <div className="stat-icon orange">
              <DollarSign size={23} />
            </div>
            <span className="stat-growth">+12.5%</span>
          </div>
          <p>Total Revenue</p>
          <h2>₹84,250</h2>
          <small>Compared to last week</small>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <div className="stat-icon purple">
              <ShoppingBag size={23} />
            </div>
            <span className="stat-growth">+8.2%</span>
          </div>
          <p>Total Orders</p>
          <h2>1,248</h2>
          <small>Compared to last week</small>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <div className="stat-icon blue">
              <Users size={23} />
            </div>
            <span className="stat-growth">+5.4%</span>
          </div>
          <p>Total Customers</p>
          <h2>856</h2>
          <small>Compared to last week</small>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <div className="stat-icon green">
              <Package size={23} />
            </div>
            <span className="stat-growth">+4.5%</span>
          </div>
          <p>Total Products</p>
          <h2>64</h2>
          <small>Available food items</small>
        </div>

      </div>

      {/* Analytics */}

      <div className="dashboard-grid">

        <div className="dashboard-card revenue-card">
          <div className="card-heading">
            <div>
              <h3>Revenue Analytics</h3>
              <p>Weekly revenue performance</p>
            </div>
            <TrendingUp color="#16a36a" size={22} />
          </div>

          <div className="revenue-info">
            <h2>₹24,850</h2>
            <span>+15.8% this week</span>
          </div>

          <div className="chart">
            {[40, 65, 50, 80, 60, 90, 100].map((height, index) => (
              <div className="chart-column" key={index}>
                <div
                  className="chart-bar"
                  style={{ height: `${height}%` }}
                ></div>
                <span>
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}

        <div className="dashboard-card order-summary">
          <div className="card-heading">
            <div>
              <h3>Order Summary</h3>
              <p>Today's order status</p>
            </div>
            <ShoppingBag color="#ff7139" size={22} />
          </div>

          <div className="summary-item">
            <div className="summary-icon delivered">
              <CheckCircle size={19} />
            </div>
            <div>
              <h4>Delivered</h4>
              <small>Successfully completed</small>
            </div>
            <strong>65</strong>
          </div>

          <div className="summary-item">
            <div className="summary-icon pending">
              <Clock size={19} />
            </div>
            <div>
              <h4>Pending</h4>
              <small>Waiting for confirmation</small>
            </div>
            <strong>20</strong>
          </div>

          <div className="summary-item">
            <div className="summary-icon processing">
              <ChefHat size={19} />
            </div>
            <div>
              <h4>Processing</h4>
              <small>Currently preparing</small>
            </div>
            <strong>15</strong>
          </div>
        </div>

      </div>

      {/* Recent Orders */}

      <div className="dashboard-card recent-orders">

        <div className="card-heading">
          <div>
            <h3>Recent Orders</h3>
            <p>Latest customer orders</p>
          </div>

          <button
            className="view-all-btn"
            onClick={() => setActivePage("orders")}
          >
            View All →
          </button>
        </div>

        <div className="table-search">
          <Search size={17} />
          <input
            type="text"
            placeholder="Search orders..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ORDER ID</th>
                <th>CUSTOMER</th>
                <th>FOOD ITEM</th>
                <th>AMOUNT</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td className="order-id">{order.id}</td>
                  <td>{order.customer}</td>
                  <td>{order.food}</td>
                  <td className="order-amount">₹{order.amount}</td>
                  <td>
                    <span
                      className={`order-status ${order.status.toLowerCase()}`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan="5" className="no-orders">
                    No orders found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );

  // Page switching
  const renderPage = () => {
    switch (activePage) {
      case "products":
        return <ManageProducts />;

      case "customers":
        return <ManageCustomers />;

      case "orders":
        return <ManageOrders />;

      default:
        return renderDashboard();
    }
  };

  return (
    <div className="admin-container">

      {/* Sidebar */}

      <aside className={`admin-sidebar ${sidebarOpen ? "show-sidebar" : ""}`}>

        <div className="admin-brand">
          <div className="brand-icon">
            <ChefHat size={25} />
          </div>

          <div>
            <h2>Speedy <span>Eats</span></h2>
            <small>ADMIN PANEL</small>
          </div>
        </div>

        <p className="admin-label">MAIN MENU</p>

        <nav className="admin-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={`menu-item ${
                  activePage === item.id ? "active" : ""
                }`}
                onClick={() => {
                  setActivePage(item.id);
                  setSidebarOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="support-box">
            <ChefHat size={23} />
            <h4>Need Help?</h4>
            <p>Contact our support team.</p>
            <button>Get Support</button>
          </div>

          <button
            className="logout-btn"
            onClick={() => {
              localStorage.removeItem("token");
              window.location.href = "/login";
            }}
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>

      </aside>

      {/* Main Content */}

      <main className="admin-main">

        <header className="admin-header">

          <div className="header-left">
            <button
              className="mobile-menu"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X /> : <Menu />}
            </button>

            <div>
              <h3>Welcome back, Admin 👋</h3>
              <p>Manage your restaurant efficiently</p>
            </div>
          </div>

          <div className="header-right">

            <div className="header-search">
              <Search size={17} />
              <input placeholder="Search anything..." />
            </div>

            <button className="notification-btn">
              <Bell size={20} />
              <span></span>
            </button>

            <div className="admin-profile">
              <div className="profile-avatar">A</div>
              <div>
                <strong>Admin</strong>
                <small>Super Admin</small>
              </div>
            </div>

          </div>
        </header>

        <section className="admin-content">
          {renderPage()}
        </section>

      </main>

    </div>
  );
}

export default AdminDashboard;

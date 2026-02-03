import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-hero">
      {/* Center Content */}
      <div className="hero-content">
        <h1 className="restaurant-name">So & So Restaurant 🍔</h1>

        <p className="food-quote">
          “Good food is the foundation of genuine happiness.”
        </p>

        <p className="welcome-text">
          Welcome to our kitchen ❤️  
          Fresh ingredients, warm hearts, and flavors you’ll fall in love with.
        </p>
      </div>

      {/* Bottom Right Menu Button */}
      <button
        className="menu-float-btn"
        onClick={() => navigate("/menu")}
      >
        🍽 View Menu
      </button>
    </div>
  );
}

export default Home;

//  function Home() {
//    return (
//      <div style={{ color: "red", fontSize: "40px" }}>
//       HOME PAGE WORKING ✅
//     </div>
//  );
// }

// export default Home;


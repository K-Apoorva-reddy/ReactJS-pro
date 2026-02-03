// import { useContext } from "react";
// import { RestaurantContext } from "../context/RestaurantContext";

// function Menu() {
//   const { menu, addToCart } = useContext(RestaurantContext);

//   return (
//     <div>
//       <h1>Menu</h1>

//       {menu.map((item) => (
//         <div key={item.id} className="menu-card">
//           <h3>{item.name}</h3>
//           <p>₹{item.price}</p>

//           <button onClick={() => addToCart(item)}>Add to Cart</button>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default Menu;



// import { useContext } from "react";
// import { RestaurantContext } from "../context/RestaurantContext";
// import OrderCard from "../components/OrderCard";

// function Menu() {
//   const { menu, cart, addToCart, updateQuantity, removeFromCart } =
//     useContext(RestaurantContext);

//   const total = cart.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   return (
//     <div className="menu-page p-6">
//       <h1 className="text-3xl font-bold text-center mb-6">
//         Our Menu 🍕
//       </h1>

//       {/* MENU ITEMS */}
//       <div className="menu-grid">
//         {menu.map((item) => (
//           <div key={item.id} className="menu-card">
//             <img src={item.image} alt={item.name} />
//             <h2>{item.name}</h2>
//             <p>₹{item.price}</p>
//             <button onClick={() => addToCart(item)}>
//               Add to Cart
//             </button>
//           </div>
//         ))}
//       </div>

//       {/* ORDERS SECTION */}
//       <h2 className="text-2xl font-bold text-center mt-8">
//         Your Orders 🛒
//       </h2>

//       {cart.length === 0 && (
//         <p className="text-center">No items added</p>
//       )}

//       <div className="orders-grid">
//         {cart.map((item) => (
//           <OrderCard
//             key={item.id}
//             item={item}
//             updateQuantity={updateQuantity}
//             removeFromCart={removeFromCart}
//           />
//         ))}
//       </div>

//       {cart.length > 0 && (
//         <h2 className="total text-center mt-4">
//           Total: ₹{total}
//         </h2>
//       )}
//     </div>
//   );
// }

// export default Menu;



// import { useContext, useState } from "react";
// import { RestaurantContext } from "../context/RestaurantContext";

// function Menu() {
//   const { menu, addToCart } = useContext(RestaurantContext);
//   const [success, setSuccess] = useState("");

//   const handleAdd = (item) => {
//     addToCart(item);
//     setSuccess(`${item.name} added to cart ✅`);
//     setTimeout(() => setSuccess(""), 1500);
//   };

//   return (
//     <div className="menu-page">
//       <h1 className="menu-title">Our Menu 🍔🍕</h1>

//       {success && <div className="success-toast">{success}</div>}

//       <div className="menu-grid">
//         {menu.map((item) => (
//           <div key={item.id} className="menu-card">
//             <img src={item.image} alt={item.name} />
//             <h3>{item.name}</h3>
//             <p>₹{item.price}</p>
//             <button onClick={() => handleAdd(item)}>
//               Add to Cart
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Menu;


import { useContext, useState } from "react";
import { RestaurantContext } from "../context/RestaurantContext";

function Menu() {
  const { addToCart } = useContext(RestaurantContext);
  const [success, setSuccess] = useState("");

  const menu = [
    { id: 1, name: "Chicken Biryani", price: 220, image: "/images/chicken-biryani.jpg" },
    { id: 2, name: "Mutton Biryani", price: 280, image: "/images/mutton-biryani.jpg" },
    { id: 3, name: "Veg Biryani", price: 180, image: "/images/veg-biryani.jpg" },

    { id: 4, name: "Egg Fried Rice", price: 160, image: "/images/egg-fried-rice.jpg" },
    { id: 5, name: "Chicken Fried Rice", price: 190, image: "/images/chicken-fried-rice.jpg" },
    { id: 6, name: "Veg Fried Rice", price: 140, image: "/images/veg-fried-rice.jpg" },

    { id: 7, name: "Gulab Jamun", price: 90, image: "/images/gulab-jamun.jpg" },
    { id: 8, name: "Chocolate Cake", price: 150, image: "/images/chocolate-cake.jpg" },

    { id: 9, name: "Vanilla Ice Cream", price: 70, image: "/images/vanilla.jpg" },
    { id: 10, name: "Chocolate Ice Cream", price: 80, image: "/images/chocolate.jpg" },
    { id: 11, name: "Strawberry Ice Cream", price: 80, image: "/images/strawberry.jpg" },
  ];

  const handleAdd = (item) => {
    addToCart(item);
    setSuccess(`${item.name} added to cart ✅`);
    setTimeout(() => setSuccess(""), 1500);
  };

  return (
    <div className="menu-page">
      <h1 className="menu-title">Our Menu 🍛🍰🍨</h1>

      {success && <div className="success-toast">{success}</div>}

      <div className="menu-grid">
        {menu.map((item) => (
          <div key={item.id} className="menu-card">
            <img src={item.image} alt={item.name} className="menu-image" />
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <button onClick={() => handleAdd(item)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;

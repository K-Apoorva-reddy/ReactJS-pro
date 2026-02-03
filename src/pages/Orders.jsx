// import { useContext } from "react";
// import { RestaurantContext } from "../context/RestaurantContext";

// function Orders() {
//   const { cart, increaseQty, decreaseQty, removeItem } = useContext(RestaurantContext);

//   return (
//     <div className="cart-container">
//       <h2 className="cart-title">Your Orders 🛒</h2>

//       {/* EMPTY CART */}
//       {cart.length === 0 && <p className="empty-cart">No items added</p>}

//       {/* CART ITEMS */}
//       {cart.map((item) => (
//         <div key={item.id} className="cart-item">
//           <div>
//             <h4 className="cart-name">{item.name}</h4>
//             <p className="cart-price">₹{item.price}</p>
//           </div>

//           <div className="qty-controls">
//             <button onClick={() => decreaseQty(item.id)}>-</button>
//             <span>{item.quantity}</span>
//             <button onClick={() => increaseQty(item.id)}>+</button>
//           </div>

//           {/* REMOVE BUTTON */}
//           <button
//             className="remove-btn"
//             onClick={() => removeItem(item.id)}
//           >
//             Remove
//           </button>
//         </div>
//       ))}

//       {/* TOTAL */}
//       {cart.length > 0 && (
//         <h3 className="cart-total">
//           Total: ₹
//           {cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}
//         </h3>
//       )}
//     </div>
//   );
// }

// export default Orders;


import { useContext } from "react";
import { RestaurantContext } from "../context/RestaurantContext";

function Orders() {
  const { cart, increaseQty, decreaseQty, removeItem } = useContext(RestaurantContext);

  return (
    <div className="cart-container">
      <h2 className="cart-title">Your Orders 🛒</h2>

      {/* EMPTY CART */}
      {cart.length === 0 && <p className="empty-cart">No items added</p>}

      {/* CART ITEMS */}
      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <div>
            <h4 className="cart-name">{item.name}</h4>
            <p className="cart-price">₹{item.price}</p>
          </div>

          <div className="qty-controls">
            <button onClick={() => decreaseQty(item.id)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => increaseQty(item.id)}>+</button>
          </div>

          {/* REMOVE BUTTON */}
          <button
            className="remove-btn"
            onClick={() => removeItem(item.id)}
          >
            Remove
          </button>
        </div>
      ))}

      {/* TOTAL */}
      {cart.length > 0 && (
        <h3 className="cart-total">
          Total: ₹
          {cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}
        </h3>
      )}
    </div>
  );
}

export default Orders;



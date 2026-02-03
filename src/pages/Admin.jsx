// import React, { useContext } from "react";
// import { RestaurantContext } from "../context/RestaurantContext";

// function Admin() {
//   const { cart, updateQuantity, removeFromCart } = useContext(RestaurantContext);

//   const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

//   return (
//     <div className="admin-page p-6">
//       <h1 className="text-3xl font-bold mb-6 text-center">Admin Dashboard</h1>

//       {cart.length === 0 && <p className="text-gray-600 text-center">No orders yet</p>}

//       <div className="orders-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-center">
//         {cart.map((item) => (
//           <div
//             key={item.id}
//             className="order-card p-4 rounded-lg shadow-md bg-white hover:shadow-xl transition"
//           >
//             <h2 className="text-lg font-semibold mb-1">{item.name}</h2>
//             <p className="text-gray-700 mb-1">Quantity: {item.quantity}</p>
//             <p className="text-gray-700 mb-1">Price: ₹{item.price}</p>
//             <p className="text-gray-700 mb-3">
//               Subtotal: ₹{(item.price * item.quantity).toFixed(2)}
//             </p>
//             <div className="flex gap-2">
//               <button
//                 className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition"
//                 onClick={() => updateQuantity(item.id, item.quantity + 1)}
//               >
//                 +
//               </button>
//               <button
//                 className="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
//                 onClick={() =>
//                   updateQuantity(item.id, item.quantity - 1)
//                 }
//                 disabled={item.quantity <= 1}
//               >
//                 -
//               </button>
//               <button
//                 className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
//                 onClick={() => removeFromCart(item.id)}
//               >
//                 Remove
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {cart.length > 0 && (
//         <h2 className="total text-xl font-bold mt-6 text-center">
//           Total Revenue: ₹{total.toFixed(2)}
//         </h2>
//       )}
//     </div>
//   );
// }

// export default Admin;







import { useContext } from "react";
import { RestaurantContext } from "../context/RestaurantContext";

function Admin() {
  const { cart, updateQuantity, removeFromCart } =
    useContext(RestaurantContext);

  const totalRevenue = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="admin-page">
      <h1 className="menu-title">Admin Dashboard 👨‍🍳</h1>

      {cart.length === 0 && <p>No orders yet</p>}

      <div className="orders-grid">
        {cart.map((item) => (
          <div key={item.id} className="order-card">
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>
            <p>Qty: {item.quantity}</p>

            <div className="order-buttons">
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      {cart.length > 0 && (
        <h2 className="total-text">
          Total Revenue: ₹{totalRevenue}
        </h2>
      )}
    </div>
  );
}

export default Admin;

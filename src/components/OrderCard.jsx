function OrderCard({ item, updateQuantity, removeFromCart }) {
  return (
    <div className="order-card">
      <div className="order-info">
        <h4>{item.name}</h4>
        <span className="price">₹{item.price}</span>
      </div>

      <div className="qty-control">
        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
          –
        </button>
        <span>{item.quantity}</span>
        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
          +
        </button>
      </div>

      <button
        className="remove-btn"
        onClick={() => removeFromCart(item.id)}
      >
        ✖ Remove
      </button>
    </div>
  );
}

export default OrderCard;

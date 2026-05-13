import { useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";
import "./Cart.css";

const Cart = () => {
  const {
    cartItems,
    cartCount,
    cartTotal,
    removeFromCart,
    clearCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const navigate = useNavigate();
  const imgUrl = "http://gitongatruham.alwaysdata.net/static/images/";

  return (
    <div className="cart-page">
      <div className="cart-heading">
        <div>
          <h2>My Cart</h2>
          <p className="cart-subtitle">
            Review your selected bikes, update quantities, and continue shopping.
          </p>
        </div>
        <span className="cart-count">
          {cartCount} item{cartCount !== 1 ? "s" : ""}
        </span>
      </div>

      {cartItems.length === 0 ? (
        <div className="cart-empty">
          <h3>Your cart is empty</h3>
          <p>Add a few bikes from the shop to see them here.</p>
          <button
            className="summary-button"
            onClick={() => navigate("/products")}
          >
            Browse Products
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img
                  src={imgUrl + item.photo}
                  alt={item.name}
                  className="cart-item-image"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://via.placeholder.com/160x120?text=No+Image";
                  }}
                />

                <div className="cart-item-details">
                  <div className="cart-item-header">
                    <h3 className="cart-item-name">{item.name}</h3>
                    <span className="cart-item-price">
                      Ksh {item.price}
                    </span>
                  </div>

                  <p className="cart-item-subtotal">
                    Subtotal: Ksh {item.price * item.quantity}
                  </p>

                  <div className="cart-item-meta">
                    <div className="cart-item-qty">
                      <button
                        className="qty-button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => decreaseQuantity(item.id)}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        className="qty-button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => increaseQuantity(item.id)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="remove-item"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="cart-summary">
            <h3 className="summary-title">Order Summary</h3>
            <div className="summary-row">
              <span>Total items</span>
              <strong>{cartCount}</strong>
            </div>

            <div className="summary-row">
              <span>Estimated total</span>
              <strong className="summary-total">Ksh {cartTotal}</strong>
            </div>

            <div className="summary-note">
              Taxes and shipping will be calculated during checkout.
            </div>

            <button
              className="summary-button"
              onClick={() => navigate("/products")}
            >
              Continue Shopping
            </button>

            <button className="summary-button clear-cart" onClick={clearCart}>
              Clear Cart
            </button>
          </aside>
        </div>
      )}
    </div>
  );
};

export default Cart;

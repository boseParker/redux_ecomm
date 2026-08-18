import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectCartItems,
  selectCartTotal,
  removeFromCart,
  incrementQty,
  decrementQty,
  clearCart,
} from '../features/cart/cartSlice';

export default function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h2>Your cart is empty</h2>
        <Link to="/" className="btn btn-primary">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Your Cart</h1>
      <div className="cart-list">
        {items.map((item) => (
          <div className="cart-row" key={item.productId}>
            <img src={item.image} alt={item.title} />
            <div className="cart-row-info">
              <h3>{item.title}</h3>
              <p className="price">${item.price.toFixed(2)}</p>
            </div>

            <div className="qty-controls">
              <button onClick={() => dispatch(decrementQty(item.productId))}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => dispatch(incrementQty(item.productId))}>+</button>
            </div>

            <p className="line-total">${(item.qty * item.price).toFixed(2)}</p>

            <button
              className="btn btn-link remove-btn"
              onClick={() => dispatch(removeFromCart(item.productId))}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <button className="btn btn-secondary" onClick={() => dispatch(clearCart())}>
          Clear Cart
        </button>
        <div className="cart-summary-right">
          <h2>Total: ${total.toFixed(2)}</h2>
          <button className="btn btn-primary" onClick={() => navigate('/checkout')}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

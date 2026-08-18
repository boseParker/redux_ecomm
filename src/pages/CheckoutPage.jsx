import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { selectCartItems, selectCartTotal, clearCart } from '../features/cart/cartSlice';
import { placeOrder } from '../features/orders/ordersSlice';

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  const [form, setForm] = useState({
    fullName: '',
    address: '',
    city: '',
    zip: '',
    paymentMethod: 'card',
  });

  if (items.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(
      placeOrder({
        items,
        total,
        address: `${form.fullName}, ${form.address}, ${form.city} ${form.zip}`,
        paymentMethod: form.paymentMethod,
      })
    );

    dispatch(clearCart());
    navigate('/orders');
  };

  return (
    <div className="checkout">
      <h1>Checkout</h1>

      <div className="checkout-grid">
        <form onSubmit={handleSubmit} className="checkout-form">
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              name="fullName"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="John Doe"
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Address</label>
            <input
              id="address"
              name="address"
              required
              value={form.address}
              onChange={handleChange}
              placeholder="123 Main St"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="city">City</label>
              <input
                id="city"
                name="city"
                required
                value={form.city}
                onChange={handleChange}
                placeholder="New York"
              />
            </div>
            <div className="form-group">
              <label htmlFor="zip">ZIP Code</label>
              <input
                id="zip"
                name="zip"
                required
                value={form.zip}
                onChange={handleChange}
                placeholder="10001"
              />
            </div>
          </div>

          <fieldset className="payment-method">
            <legend>Payment Method</legend>
            <label className="radio">
              <input
                type="radio"
                name="paymentMethod"
                value="card"
                checked={form.paymentMethod === 'card'}
                onChange={handleChange}
              />
              Credit / Debit Card
            </label>
            <label className="radio">
              <input
                type="radio"
                name="paymentMethod"
                value="cod"
                checked={form.paymentMethod === 'cod'}
                onChange={handleChange}
              />
              Cash on Delivery (COD)
            </label>
          </fieldset>

          <button type="submit" className="btn btn-primary submit-btn">
            Place Order (${total.toFixed(2)})
          </button>
        </form>

        <div className="order-summary">
          <h2>Order Summary</h2>
          <div className="summary-items">
            {items.map((item) => (
              <div key={item.productId} className="summary-row">
                <span>
                  {item.title} <span className="muted">× {item.qty}</span>
                </span>
                <span>${(item.qty * item.price).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

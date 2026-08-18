import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectAllOrders } from '../features/orders/ordersSlice';

export default function OrderHistoryPage() {
  const orders = useSelector(selectAllOrders);

  if (orders.length === 0) {
    return (
      <div className="empty-state">
        <h2>No orders yet</h2>
        <Link to="/" className="btn btn-primary">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Order History</h1>
      <div className="order-list">
        {orders.map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-card-header">
              <div>
                <strong>Order #{order.id}</strong>
                <p className="muted">{new Date(order.date).toLocaleString()}</p>
              </div>
              <span className="status-pill">{order.status}</span>
            </div>

            <div className="order-items">
              {order.items.map((item) => (
                <div key={item.productId} className="summary-row">
                  <span>
                    {item.title} <span className="muted">× {item.qty}</span>
                  </span>
                  <span>${(item.qty * item.price).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="order-details">
              <p className="muted">Ship to: {order.address}</p>
              <p className="muted">
                Payment: {order.paymentMethod === 'card' ? 'Card' : 'Cash on Delivery'}
              </p>
              <p className="order-total">Total: ${order.total.toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../features/cart/cartSlice';

export default function Navbar() {
  const cartCount = useSelector(selectCartCount);

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        RTK Shop
      </Link>
      <nav className="nav-links">
        <Link to="/">Products</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/cart" className="cart-link">
          Cart
          {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </Link>
      </nav>
    </header>
  );
}

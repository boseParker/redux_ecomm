import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { selectProductById, selectProductsStatus } from '../features/products/productsSlice';
import { addToCart } from '../features/cart/cartSlice';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const status = useSelector(selectProductsStatus);

  const product = useSelector((state) => selectProductById(state, id));
  const [qty, setQty] = useState(1);

  if (status === 'loading') {
    return <p className="status-msg">Loading…</p>;
  }

  if (!product) {
    return (
      <div className="product-not-found">
        <p className="status-msg">Product not found.</p>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Back to Products
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, qty }));
  };

  return (
    <div className="product-detail">
      <img src={product.image} alt={product.title} />
      <div className="product-detail-info">
        <h1>{product.title}</h1>
        <p className="category">{product.category}</p>
        <p className="price">${product.price.toFixed(2)}</p>
        <p className="description">{product.description}</p>
        <p className="stock">{product.stock} in stock</p>

        <div className="qty-selector">
          <label htmlFor="qty">Quantity</label>
          <input
            id="qty"
            type="number"
            min="1"
            max={product.stock}
            value={qty}
            onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
          />
        </div>

        <button className="btn btn-primary" onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

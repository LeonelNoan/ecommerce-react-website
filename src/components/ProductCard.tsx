import { Link } from "react-router-dom";
import type { Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
        className="product-card-image"
      />
      <div className="product-card-content">
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-price">${product.price.toFixed(2)}</p>
      </div>
      <div>
        <Link className="btn btn-secondary" to={`/product/${product.id}`}>
          View Details
        </Link>
        <button className="btn btn-primary">Add to cart</button>
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom'

// Fake Store API has no color data, so these swatches are purely decorative,
// picked deterministically from the product id.
const SWATCHES = ['#c7b9a3', '#7f96ab', '#a893c2', '#b1c19a', '#cf9a83', '#8c8577']

export default function ProductCard({ product, addToCart, isWishlisted, onToggleWishlist }) {
  const isBestSeller = product.rating?.rate >= 4.3
  const start = product.id % SWATCHES.length

  return (
    <article className="product-card card border-0 bg-transparent h-100">
      <div className="product-card-media bg-light rounded" style={{ aspectRatio: '4 / 5' }}>
        <Link to={`/product/${product.id}`} className="product-card-media-link d-block w-100 h-100">
          <img src={product.image} alt={product.title} loading="lazy" className="w-100 h-100" style={{ objectFit: 'cover' }} />
        </Link>

        {isBestSeller && (
          <span className="product-card-badge badge bg-white text-primary position-absolute top-0 start-0 m-2 fw-semibold">
            Best Seller
          </span>
        )}

        <button
          className={isWishlisted
            ? 'product-card-heart is-active btn btn-light rounded-circle position-absolute top-0 end-0 m-2 text-primary d-flex align-items-center justify-content-center p-0'
            : 'product-card-heart btn btn-light rounded-circle position-absolute top-0 end-0 m-2 text-primary d-flex align-items-center justify-content-center p-0'}
          style={{ width: '32px', height: '32px' }}
          onClick={() => onToggleWishlist(product.id)}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8">
            <path d="M12 20.5s-7.5-4.6-9.7-9.1C.7 8 2.1 4.6 5.4 3.9c2-.4 3.9.5 5 2.1 1.1-1.6 3-2.5 5-2.1 3.3.7 4.7 4.1 3.1 7.5C19.5 15.9 12 20.5 12 20.5Z" strokeLinejoin="round" />
          </svg>
        </button>

        <button className="product-card-add btn btn-light w-100 fw-semibold text-primary rounded-0" onClick={() => addToCart(product, 1)}>
          Add to cart
        </button>
      </div>

      <div className="product-card-body card-body px-0 pb-0 pt-2">
        <Link to={`/product/${product.id}`} className="product-card-title d-block fw-semibold text-primary text-decoration-none mb-1">
          {product.title}
        </Link>
        <div className="product-card-footer d-flex align-items-center justify-content-between">
          <span className="product-card-price fw-medium">${product.price.toFixed(2)}</span>
          <span className="product-card-swatches d-flex gap-1">
            {[0, 1, 2].map((i) => (
              <span key={i} className="swatch-dot rounded-1 d-inline-block" style={{ width: '13px', height: '13px', background: SWATCHES[(start + i) % SWATCHES.length] }} />
            ))}
          </span>
        </div>
      </div>
    </article>
  )
}

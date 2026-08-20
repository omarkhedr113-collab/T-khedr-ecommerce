import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'

export default function ProductDetails({ addToCart }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [status, setStatus] = useState('loading')
  const [quantity, setQuantity] = useState(1)
  const [justAdded, setJustAdded] = useState(false)

  useEffect(() => {
    setStatus('loading')
    setJustAdded(false)
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [id])

  function handleAddToCart() {
    addToCart(product, quantity)
    setJustAdded(true)
  }

  if (status === 'loading') {
    return <div className="state-message text-center py-5 text-body-secondary">Unpacking this item…</div>
  }

  if (status === 'error' || !product) {
    return (
      <div className="state-message state-error alert alert-danger text-center m-4">
        We couldn't find that product. <Link to="/shop">Back to shop</Link>
      </div>
    )
  }

  return (
    <div className="product-details container py-4">
      <button className="back-link btn btn-link text-secondary text-decoration-none ps-0 mb-3" onClick={() => navigate(-1)}>← Back</button>

      <div className="product-details-grid row g-4 g-md-5">
        <div className="product-details-media col-12 col-md-6 bg-light border rounded-3 d-flex align-items-center justify-content-center p-4" style={{ minHeight: '380px' }}>
          <img src={product.image} alt={product.title} style={{ maxHeight: '340px', objectFit: 'contain' }} className="img-fluid" />
        </div>

        <div className="product-details-info col-12 col-md-6">
          <p className="product-details-category font-mono text-uppercase small text-body-secondary mb-2">{product.category}</p>
          <h1 className="product-details-title text-primary text-uppercase h3 mb-3">{product.title}</h1>
          <p className="product-details-price fs-3 fw-semibold mb-3">${product.price.toFixed(2)}</p>
          <p className="product-details-description text-secondary mb-4">{product.description}</p>

          <div className="quantity-row d-flex align-items-center gap-3 mb-4">
            <label htmlFor="quantity" className="form-label mb-0 small text-secondary">Quantity</label>
            <div className="quantity-stepper input-group input-group-sm" style={{ width: 'auto' }}>
              <button className="btn btn-light" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
              <input
                id="quantity"
                type="number"
                min="1"
                className="form-control text-center"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
              />
              <button className="btn btn-light" onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
          </div>

          <button className="btn btn-primary" onClick={handleAddToCart}>Add to cart</button>

          {justAdded && (
            <p className="added-confirmation text-secondary mt-3 mb-0">
              Added to cart. <Link to="/cart" className="text-primary fw-semibold">View cart →</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

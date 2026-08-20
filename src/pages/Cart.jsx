import { Link } from 'react-router-dom'

export default function Cart({ cart, updateQuantity, removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (cart.length === 0) {
    return (
      <div className="cart-empty state-message container text-center py-5 d-flex flex-column align-items-center gap-3">
        <p className="mb-0 text-secondary">Your cart is empty.</p>
        <Link to="/shop" className="btn btn-primary">Continue shopping</Link>
      </div>
    )
  }

  return (
    <div className="cart container py-4">
      <h1 className="cart-title text-primary text-uppercase mb-4">Your cart</h1>

      <div className="cart-list d-flex flex-column gap-3 mb-4">
        {cart.map((item) => (
          <div className="cart-item row g-3 align-items-center bg-white border rounded-3 p-3 mx-0" key={item.id}>
            <div className="col-3 col-md-2">
              <img src={item.image} alt={item.title} className="cart-item-image img-fluid rounded bg-light p-1" style={{ aspectRatio: '1 / 1', objectFit: 'contain' }} />
            </div>

            <div className="cart-item-info col-9 col-md-4">
              <p className="cart-item-category font-mono text-uppercase small text-body-secondary mb-1">{item.category}</p>
              <Link to={`/product/${item.id}`} className="cart-item-title d-block text-decoration-none text-primary fw-semibold text-truncate">{item.title}</Link>
              <p className="cart-item-unit-price font-mono small text-body-secondary mb-0 mt-1">${item.price.toFixed(2)} each</p>
            </div>

            <div className="col-6 col-md-3">
              <div className="quantity-stepper input-group input-group-sm">
                <button className="btn btn-light" onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                <input
                  type="number"
                  min="1"
                  className="form-control text-center"
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item.id, Math.max(1, Number(e.target.value) || 1))}
                />
                <button className="btn btn-light" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              </div>
            </div>

            <p className="cart-item-subtotal font-mono col-6 col-md-2 fw-medium fs-6 mb-0 text-md-end">${(item.price * item.quantity).toFixed(2)}</p>

            <div className="col-12 col-md-1 text-md-end">
              <button className="cart-item-remove btn btn-link text-primary btn-sm p-0 text-decoration-none" onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary card border rounded-3 p-3 ms-auto" style={{ maxWidth: '340px' }}>
        <div className="cart-summary-row d-flex justify-content-between align-items-baseline mb-3 text-secondary">
          <span>Total</span>
          <span className="cart-summary-total font-mono fs-4 fw-semibold text-dark">${total.toFixed(2)}</span>
        </div>
        <button className="btn btn-primary btn-full w-100 mb-2">Checkout</button>
        <Link to="/shop" className="cart-continue-link text-center d-block small text-secondary">Continue shopping</Link>
      </div>
    </div>
  )
}

import { useState, useEffect, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'

const DENSITY_OPTIONS = [
  { id: 'compact', cols: 4 },
  { id: 'default', cols: 3 },
  { id: 'wide', cols: 2 },
]

export default function Home({ addToCart, wishlist, toggleWishlist, searchTerm, onSearchChange }) {
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading') // loading | ready | error
  const [category, setCategory] = useState('all')
  const [sortBy, setSortBy] = useState('featured')
  const [filterOpen, setFilterOpen] = useState(false)
  const [density, setDensity] = useState('default')
  const [searchParams] = useSearchParams()
  const wishlistView = searchParams.get('view') === 'wishlist'

  useEffect(() => {
    setStatus('loading')
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [])

  const categories = useMemo(() => ['all', ...new Set(products.map((p) => p.category))], [products])

  const visibleProducts = useMemo(() => {
    let list = products.filter((p) => {
      if (wishlistView) return wishlist.includes(p.id)
      const matchesCategory = category === 'all' || p.category === category
      const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase())
      return matchesCategory && matchesSearch
    })

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
    if (sortBy === 'name-asc') list = [...list].sort((a, b) => a.title.localeCompare(b.title))
    return list
  }, [products, searchTerm, category, sortBy, wishlistView, wishlist])

  const gridCols = DENSITY_OPTIONS.find((d) => d.id === density).cols
  const bandTitle = wishlistView ? 'Wishlist' : category === 'all' ? 'All Products' : category

  // Bootstrap column span per row, derived from the density concept (4/3/2 cols -> 12-col grid)
  const colClass = gridCols === 4 ? 'col-6 col-md-3' : gridCols === 2 ? 'col-6 col-md-6' : 'col-6 col-md-4'

  return (
    <div className="home container py-4">
      <section className="hero-band bg-body-tertiary border-bottom mb-4 px-3 px-md-4 py-4">
        <p className="breadcrumb small text-secondary mb-2">
          <Link to="/" className="breadcrumb-link text-decoration-none text-secondary">Home</Link>{' '}
          <span className="breadcrumb-sep text-body-tertiary">›</span>{' '}
          <Link to="/shop" className="breadcrumb-link breadcrumb-current text-decoration-none text-primary">Products</Link>
        </p>
        <h1 className="hero-band-title text-primary text-uppercase mb-0" style={{ fontSize: 'clamp(32px, 5vw, 48px)' }}>{bandTitle}</h1>
      </section>

      {!wishlistView && (
        <section className="toolbar d-flex flex-wrap align-items-center justify-content-between gap-3 border-bottom pb-3 mb-4">
          <div className="toolbar-left">
            <button className={filterOpen ? 'filter-btn is-open btn btn-link text-primary text-decoration-none d-flex align-items-center gap-2 fw-semibold' : 'filter-btn btn btn-link text-dark text-decoration-none d-flex align-items-center gap-2 fw-semibold'} onClick={() => setFilterOpen(!filterOpen)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 6h16M7 12h10M10 18h4" strokeLinecap="round" />
              </svg>
              Filter
            </button>
          </div>

          <div className="toolbar-right d-flex align-items-center gap-3">
            <div className="density-toggle btn-group" role="group">
              {DENSITY_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  className={option.id === density ? 'density-btn is-active btn btn-outline-primary btn-sm' : 'density-btn btn btn-outline-secondary btn-sm border-0'}
                  onClick={() => setDensity(option.id)}
                >
                  <span className={`density-icon density-icon-${option.id}`}>
                    <span></span><span></span><span></span><span></span>
                  </span>
                </button>
              ))}
            </div>

            <label className="sort-select d-flex align-items-center gap-2 mb-0">
              <span className="sort-select-label small text-body-secondary">Sort by</span>
              <select className="form-select form-select-sm" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A–Z</option>
              </select>
            </label>
          </div>
        </section>
      )}

      {filterOpen && !wishlistView && (
        <section className="category-panel d-flex flex-wrap gap-2 mb-4">
          {categories.map((cat) => (
            <button key={cat} className={cat === category ? 'pill pill-active btn btn-primary btn-sm rounded-pill text-capitalize font-mono' : 'pill btn btn-outline-secondary btn-sm rounded-pill text-capitalize font-mono'} onClick={() => setCategory(cat)}>
              {cat}
            </button>
          ))}
        </section>
      )}

      {status === 'loading' && <div className="state-message text-center py-5 text-body-secondary">Gathering the racks…</div>}

      {status === 'error' && (
        <div className="state-message state-error alert alert-danger text-center">
          Couldn't load products right now. Please refresh and try again.
        </div>
      )}

      {status === 'ready' && visibleProducts.length === 0 && (
        <div className="state-message text-center py-5 text-body-secondary">
          {wishlistView
            ? 'Your wishlist is empty. Tap the heart on any product to save it here.'
            : `Nothing matches "${searchTerm}" in ${category === 'all' ? 'the shop' : category}.`}
        </div>
      )}

      {status === 'ready' && visibleProducts.length > 0 && (
        <section className="product-grid row g-3 g-md-4">
          {visibleProducts.map((product) => (
            <div className={colClass} key={product.id}>
              <ProductCard
                product={product}
                addToCart={addToCart}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={toggleWishlist}
              />
            </div>
          ))}
        </section>
      )}
    </div>
  )
}

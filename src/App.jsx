import { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Landing from './pages/Landing.jsx'
import Home from './pages/Home.jsx'
import ProductDetails from './pages/ProductDetails.jsx'
import Cart from './pages/Cart.jsx'
import Login from './pages/Login.jsx'


export default function App() {
  const location = useLocation()
  const isLanding = location.pathname === '/'

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('tk-cart')
    return saved ? JSON.parse(saved) : []
  })
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('tk-wishlist')
    return saved ? JSON.parse(saved) : []
  })
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('tk-user')
    return saved ? JSON.parse(saved) : null
  })
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    localStorage.setItem('tk-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('tk-wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  useEffect(() => {
    localStorage.setItem('tk-user', JSON.stringify(user))
  }, [user])

  function addToCart(product, quantity) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        )
      }
      return [...prev, { ...product, quantity }]
    })
  }

  function updateQuantity(id, quantity) {
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, quantity } : item)))
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  function toggleWishlist(id) {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id]))
  }

  function login(credentials) {
    // Login.jsx calls login(email) on sign-in, or login({firstName, lastName, email, phone}) on sign-up
    const nextUser = typeof credentials === 'string' ? { email: credentials } : credentials
    setUser(nextUser)
  }

  function logout() {
    setUser(null)
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const wishlistCount = wishlist.length

  return (
    <div className="app-shell">
      {!isLanding && (
        <Navbar
          cartCount={cartCount}
          wishlistCount={wishlistCount}
          user={user}
          onLogout={logout}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />
      )}

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Landing />} />

          <Route
            path="/shop"
            element={
              <Home
                addToCart={addToCart}
                wishlist={wishlist}
                toggleWishlist={toggleWishlist}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
              />
            }
          />

          <Route path="/product/:id" element={<ProductDetails addToCart={addToCart} />} />

          <Route
            path="/cart"
            element={<Cart cart={cart} updateQuantity={updateQuantity} removeFromCart={removeFromCart} />}
          />

          <Route path="/login" element={<Login user={user} login={login} />} />
        </Routes>
      </main>
    </div>
  )
}

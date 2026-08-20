import { useState } from 'react'
import { useNavigate, useLocation, Navigate } from 'react-router-dom'

export default function Login({ user, login }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [mode, setMode] = useState(location.state?.mode === 'signup' ? 'signup' : 'login')
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  })
  const [error, setError] = useState('')

  if (user) {
    return <Navigate to="/shop" replace />
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function switchMode(nextMode) {
    setMode(nextMode)
    setError('')
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (mode === 'login') {
      if (!form.email || !form.password) return setError('Please fill in both fields.')
      login(form.email)
      navigate('/shop')
      return
    }

    // Sign up
    if (!form.firstName || !form.lastName || !form.email || !form.phone || !form.password || !form.confirmPassword) {
      return setError('Please fill in every field.')
    }
    if (form.password !== form.confirmPassword) {
      return setError('Passwords do not match.')
    }

    login({ firstName: form.firstName, lastName: form.lastName, email: form.email, phone: form.phone })
    navigate('/shop')
  }

  return (
    <div className="auth container d-flex justify-content-center py-5">
      <div className="auth-card card border rounded-3 p-4" style={{ maxWidth: '400px', width: '100%' }}>
        <div className="auth-toggle btn-group w-100 mb-4" role="group">
          <button
            type="button"
            className={mode === 'login' ? 'auth-toggle-btn active btn btn-primary' : 'auth-toggle-btn btn btn-light'}
            onClick={() => switchMode('login')}
          >
            Sign in
          </button>
          <button
            type="button"
            className={mode === 'signup' ? 'auth-toggle-btn active btn btn-primary' : 'auth-toggle-btn btn btn-light'}
            onClick={() => switchMode('signup')}
          >
            Create account
          </button>
        </div>

        
        

        <form className="auth-form d-flex flex-column gap-3" onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <div className="auth-form-row row g-3">
              <div className="auth-form-field col-6">
                <label htmlFor="firstName" className="form-label small text-secondary">First name</label>
                <input id="firstName" name="firstName" className="form-control" value={form.firstName} onChange={handleChange}  />
              </div>
              <div className="auth-form-field col-6">
                <label htmlFor="lastName" className="form-label small text-secondary">Last name</label>
                <input id="lastName" name="lastName" className="form-control" value={form.lastName} onChange={handleChange} />
              </div>
            </div>
          )}

          <div>
            <label htmlFor="email" className="form-label small text-secondary">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              className="form-control"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          {mode === 'signup' && (
            <div>
              <label htmlFor="phone" className="form-label small text-secondary">Phone number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                className="form-control"
                value={form.phone}
                onChange={handleChange}
              />
            </div>
          )}

          <div>
            <label htmlFor="password" className="form-label small text-secondary">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              className="form-control"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          {mode === 'signup' && (
            <div>
              <label htmlFor="confirmPassword" className="form-label small text-secondary">Confirm password</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                className="form-control"
                value={form.confirmPassword}
                onChange={handleChange}
              />
            </div>
          )}

          {error && <p className="auth-error text-primary small mb-0">{error}</p>}

          <button type="submit" className="btn btn-primary btn-full w-100 mt-2">
            {mode === 'login' ? 'Sign in' : 'Create account'}
          </button>
        </form>

        
      </div>
    </div>
  )
}

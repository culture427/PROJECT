import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const Signin = () => {
  const [email, SetEmail] = useState("")
  const [password, SetPassword] = useState("")
  const [loading, SetLoading] = useState('')
  const [error, SetError] = useState('')

  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    SetLoading('Logging you in...')

    try {
      const data = new FormData()
      data.append('email', email)
      data.append('password', password)

      const response = await axios.post(
        'http://gitongatruham.alwaysdata.net/api/signin',
        data
      )

      SetLoading("")

      if (response.data.user) {
        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        )
        navigate("/")
      } else {
        SetError(response.data.message)
      }

    } catch (error) {
      SetLoading("")
      SetError("Login failed. Try again.")
    }
  }

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h2 className="auth-title">
           Welcome Back Rider
        </h2>

        <p className="auth-subtitle">
          Sign in to continue your journey
        </p>

        <form onSubmit={submit} className="auth-form">

          {loading && (
            <div className="msg success">{loading}</div>
          )}

          {error && (
            <div className="msg error">{error}</div>
          )}

          <input
            type="email"
            placeholder="Enter email"
            className="auth-input"
            value={email}
            onChange={(e) => SetEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter password"
            className="auth-input"
            onChange={(e) => SetPassword(e.target.value)}
            required
          />

          <button type="submit" className="auth-btn">
            Sign In
          </button>

        </form>

        <p className="auth-footer">
          Don’t have an account?{" "}
          <Link to="/signup">Sign up</Link>
        </p>

      </div>

    </div>
  )
}

export default Signin
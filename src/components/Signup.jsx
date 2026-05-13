import { useState } from "react"
import { Link } from "react-router-dom"
import axios from "axios"

const Signup = () => {
  const [username, SetUsername] = useState("")
  const [email, SetEmail] = useState("")
  const [password, SetPassword] = useState("")
  const [phone, SetPhone] = useState("")

  const [loading, SetLoading] = useState('')
  const [success, SetSuccess] = useState('')
  const [error, SetError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    SetLoading('Creating your rider account...')

    try {
      const data = new FormData()
      data.append('username', username)
      data.append('email', email)
      data.append('password', password)
      data.append('phone', phone)

      const response = await axios.post(
        'http://gitongatruham.alwaysdata.net/api/signup',
        data
      )

      SetLoading('')
      SetSuccess("🎉 Account created successfully!")

      SetUsername('')
      SetEmail('')
      SetPassword('')
      SetPhone('')

    } catch (error) {
      SetLoading('')
      SetError("Signup failed. Try again.")
    }
  }

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h2 className="auth-title">
          Join the Bike Tribe
        </h2>

        <p className="auth-subtitle">
          Create your rider account
        </p>

        <form onSubmit={submit} className="auth-form">

          {loading && (
            <div className="msg success">{loading}</div>
          )}

          {success && (
            <div className="msg success">{success}</div>
          )}

          {error && (
            <div className="msg error">{error}</div>
          )}

          <input
            type="text"
            placeholder="Username"
            className="auth-input"
            value={username}
            onChange={(e) => SetUsername(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email"
            className="auth-input"
            value={email}
            onChange={(e) => SetEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="auth-input"
            onChange={(e) => SetPassword(e.target.value)}
            required
          />

          <input
            type="tel"
            placeholder="Phone (254...)"
            className="auth-input"
            value={phone}
            onChange={(e) => SetPhone(e.target.value)}
            required
          />

          <button className="auth-btn" type="submit">
            Create Account
          </button>

        </form>

        <p className="auth-footer">
          Already a rider?{" "}
          <Link to="/signin">Sign in</Link>
        </p>

      </div>

    </div>
  )
}

export default Signup
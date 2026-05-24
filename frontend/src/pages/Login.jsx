import { useState, useContext } from "react"
import { useNavigate, Link } from "react-router-dom"

import API from "../services/api"
import { AuthContext } from "../context/AuthContext"

import "../style/Login.css"

function Login() {

  const { login } = useContext(AuthContext)

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      const response = await API.post(
        "/login",
        formData
      )

      login(response.data.access_token)

      alert("Login Successful")

      navigate("/chat")

    } catch (error) {

      console.log(error)

      alert("Invalid Credentials")
    }
  }

  return (

    <div className="login-container">

      <div className="login-card">

        <h1>Welcome Back</h1>

        <p className="subtitle">
          Login to continue
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            onChange={handleChange}
          />

          <button type="submit">
            Login
          </button>

        </form>

        <p className="register-text">
          Don’t have an account?
        </p>

        <Link to="/register" className="register-link">
          Create Account
        </Link>

      </div>

    </div>
  )
}

export default Login
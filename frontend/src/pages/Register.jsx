import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import "../style/Register.css"
import API from "../services/api"

function Register() {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    username: "",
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

      await API.post("/register", formData)

      alert("Registration Successful")

      navigate("/")

    } catch (error) {

      console.log(error)

      alert("Registration Failed")
    }
  }

  return (

    <div className="register-container">

      <div className="register-card">

        <h1>Register</h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="username"
            placeholder="Username"
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />

          <button type="submit">
            Register
          </button>

        </form>

        <p className="login-text">
          Already have an account?
        </p>

        <Link to="/" className="login-link">
          Login Here
        </Link>

      </div>

    </div>
  )
}

export default Register
import { useState, useContext } from "react"
import { useNavigate, Link } from "react-router-dom"
import api from "../utils/axios"
import { AuthContext } from "../context/authContext"

const Login = () => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const navigate = useNavigate()
  const { login } = useContext(AuthContext)


  const handleLogin = async (e) => {

    e.preventDefault()

    try {

      const res = await api.post("/user/login", {
        email,
        password
      })
      console.log(res.data)

       localStorage.setItem(
      "userInfo",
      JSON.stringify(res.data)
    )

      login(res.data)
      

      navigate("/game")

    } catch (err) {

      setError(err.response?.data?.message || "Login failed")

    }

  }


  return (

    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-blue-500 to-purple-500">

      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-lg shadow-lg w-96"
      >

        <h2 className="text-3xl font-bold mb-6 text-center">

          Login

        </h2>


        {error && (

          <p className="text-red-500 mb-3">

            {error}

          </p>

        )}


        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border mb-3"
          onChange={(e)=> setEmail(e.target.value)}
        />


        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 border mb-3"
          onChange={(e)=> setPassword(e.target.value)}
        />


        <button
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >

          Login

        </button>


        <p className="mt-3 text-center">

          Don't have account?

          <Link
            to="/register"
            className="text-blue-500 ml-1"
          >
            Register
          </Link>

        </p>

      </form>

    </div>

  )

}

export default Login

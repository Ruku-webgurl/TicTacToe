import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import api from "../utils/axios"

const Register = () => {

  const [username, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const navigate = useNavigate()


  const handleRegister = async (e) => {

    e.preventDefault()

    try {

    const {data} = await api.post("/user/register", {
        username,
        email,
        password
      })
      localStorage.setItem("userInfo", JSON.stringify(data))

      navigate("/")

    } catch (err) {

      setError(err.response?.data?.message || "Register failed")

    }

  }


  return (

    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-purple-500 to-blue-500">

      <form
        onSubmit={handleRegister}
        className="bg-white p-8 rounded-lg shadow-lg w-96"
      >

        <h2 className="text-3xl font-bold mb-6 text-center">

          Register

        </h2>


        {error && (

          <p className="text-red-500 mb-3">

            {error}

          </p>

        )}


        <input
          type="text"
          placeholder="Name"
          className="w-full p-2 border mb-3"
          onChange={(e)=> setName(e.target.value)}
        />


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
          className="w-full bg-purple-500 text-white p-2 rounded hover:bg-purple-600"
        >

          Register

        </button>


        <p className="mt-3 text-center">

          Already have account?

          <Link
            to="/"
            className="text-blue-500 ml-1"
          >
            Login
          </Link>

        </p>

      </form>

    </div>

  )

}

export default Register

import { useContext } from "react"
import { useNavigate } from "react-router-dom"
import { UserContext } from "../contexts/UserContext"

export default function Login() {
    const navigate = useNavigate()
    const { login } = useContext(UserContext)

    function handleLogin(formData: FormData) {
        const username = formData.get("username")
        console.log(`Username inserito: ${username}`)

        if (username) {
            login(username.toString())
            navigate("/profile")
        } else {
            alert("Inserisci un username!")
        }
    }

    return (
        <form action={handleLogin}>
            <h1>Login</h1>
            <label htmlFor="username">Username: </label>
            <input type="text" name="username" id="username" placeholder="pippobaldo12" />
            <br />
            <button type="submit">Login</button>
        </form>
    )
}
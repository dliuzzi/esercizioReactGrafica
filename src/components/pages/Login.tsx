import { useNavigate } from "react-router-dom"

export default function Login() {
    const navigate = useNavigate()

    function login(formData: FormData) {
        const username = formData.get("username")
        console.log(`Username inserito: ${username}`)

        if (username) {
            navigate("/profile")
        } else {
            alert("Inserisci un username!")
        }
    }

    return (
        <form action={login}>
            <label htmlFor="username">Username: </label>
            <input type="text" name="username" id="username" placeholder="pippobaldo12" />
            <br />
            <button type="submit">Login</button>
        </form>
    )
}
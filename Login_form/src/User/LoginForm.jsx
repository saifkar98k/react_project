import { useState } from "react";

function Login({ data, login, setlogin }) {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    function Validate() {
        const user = data.find(
            (val) =>
                val.username === username &&
                val.password === password
        );

        if (user) {
            setlogin(true);
            console.log("Login Successful");
            <h1>
                logged in
            </h1>
        }
        else {
            setlogin(false);
            console.log("Invalid Username or Password");
        }
    }

    return (
        <div id="container">

            <input
                type="text"
                placeholder="Enter Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />

            <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={Validate}>
                Submit
            </button>

        </div>
    );
}

export default Login;
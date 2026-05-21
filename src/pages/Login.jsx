import { useState } from "react";

import { useNavigate } from "react-router-dom";

import api from "../services/api";

function Login()
{
    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const handleLogin = async () =>
    {
        try
        {
            const response = await api.post(
                "/auth/login",
                {
                    email,
                    password
                }
            );

            localStorage.setItem(
                "token",
                response.data
            );

            alert("Login Successful");

            navigate("/dashboard");
        }
        catch(error)
        {
            alert("Invalid Credentials");
        }
    };

    return (
        <div className="auth-container">

            <div className="auth-card">

                <h1>Team Task Manager</h1>

                <input
                    type="email"
                    placeholder="Enter Email"
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                />

                <button
                    className="main-button"
                    onClick={handleLogin}
                >
                    Login
                </button>

                <button
                    className="secondary-button"
                    onClick={() => navigate("/register")}
                >
                    Register
                </button>

            </div>

        </div>
    );
}

export default Login;
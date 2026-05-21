import { useState } from "react";

import { useNavigate } from "react-router-dom";

import api from "../services/api";

function Register()
{
    const navigate = useNavigate();

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const handleRegister = async () =>
    {
        try
        {
            await api.post(
                "/auth/register",
                {
                    name,
                    email,
                    password,
                    role: "ADMIN"
                }
            );

            alert("Registration Successful");

            navigate("/");
        }
        catch(error)
        {
            alert("Registration Failed");
        }
    };

    return (
        <div className="auth-container">

            <div className="auth-card">

                <h1>Create Account</h1>

                <input
                    type="text"
                    placeholder="Enter Name"
                    onChange={(e) =>
                        setName(e.target.value)
                    }
                />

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
                    onClick={handleRegister}
                >
                    Register
                </button>

                <button
                    className="secondary-button"
                    onClick={() => navigate("/")}
                >
                    Back To Login
                </button>

            </div>

        </div>
    );
}

export default Register;
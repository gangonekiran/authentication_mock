"use client";

import { useState } from "react";

export default function LoginPage() {

    const [username, setUsername] = useState("admin");
    const [message, setMessage] = useState("");

    async function login() {

        const response = await fetch("/api/auth/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                username
            })

        });

        const result = await response.json();

        if (result.success) {

            window.location.href = "/dashboard";

        } else {

            setMessage(result.message);

        }

    }

    return (

        <div
            style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100vh",
                background: "#f5f5f5"
            }}
        >

            <div
                style={{
                    width: 350,
                    padding: 30,
                    background: "white",
                    borderRadius: 8,
                    boxShadow: "0 2px 8px rgba(0,0,0,.2)"
                }}
            >

                <h2>CIS Authentication</h2>

                <input

                    value={username}

                    onChange={(e) => setUsername(e.target.value)}

                    placeholder="Username"

                    style={{
                        width: "100%",
                        padding: 10,
                        marginTop: 20
                    }}

                />

                <button

                    onClick={login}

                    style={{
                        width: "100%",
                        marginTop: 20,
                        padding: 10,
                        cursor: "pointer"
                    }}

                >

                    Login

                </button>

                <p
                    style={{
                        color: "red",
                        marginTop: 20
                    }}
                >

                    {message}

                </p>

            </div>

        </div>

    );

}
"use client";

import { useState } from "react";

// 1. Place dynamic at the top – most important!
export const dynamic = "force-dynamic";

// 2. Import api here if you want to use it (optional, recommended)
import api from "@/lib/api";

export default function RegisterPage() {
    const [form, setForm] = useState({
        username: "",
        password: "",
        email: "",
    });

    const [message, setMessage] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            // Option 1: using fetch (works perfectly)
            const res = await fetch("/api/user/register", {
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            // Option 2: using api helper (if you created lib/api.ts)
            // const res = await api.post("/api/user/register", form);

            const data = await res.json();

            if (res.ok) {
                setMessage("Registration successful!");
            } else {
                setMessage(data.message || "Registration failed");
            }
        } catch (error) {
            setMessage("Server connection error");
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-96">
                <h2 className="text-xl font-bold mb-4">Register</h2>

                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={form.username}
                    onChange={handleChange}
                    className="w-full p-2 border rounded mb-3"
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full p-2 border rounded mb-3"
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    className="w-full p-2 border rounded mb-4"
                    required
                />

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                >
                    Register
                </button>

                {message && (
                    <p className="mt-3 text-center text-sm text-red-500">{message}</p>
                )}
            </form>
        </div>
    );
}

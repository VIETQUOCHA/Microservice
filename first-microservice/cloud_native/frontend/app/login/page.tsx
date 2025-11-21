"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// REQUIRED: disable prerender for client page
export const dynamic = "force-dynamic";

export default function LoginPage() {
    const router = useRouter();
    const [form, setForm] = useState({ username: "", password: "" });
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const res = await fetch("/api/user/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
                credentials: "include", // extremely important to receive JSESSIONID cookie
            });

            const data = await res.json();

            if (res.ok) {
                setMessage("Login successful!");
                // Redirect immediately
                router.push("/tasks");
                router.refresh(); // refresh so Navbar updates user info
            } else {
                setMessage(data.error || "Invalid username or password");
            }
        } catch (err) {
            setMessage("Server connection error. Please try again!");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md"
            >
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
                    Login
                </h2>

                <div className="space-y-5">
                    <input
                        type="text"
                        name="username"
                        placeholder="Username"
                        value={form.username}
                        onChange={handleChange}
                        className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                        required
                        disabled={loading}
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                        className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                        required
                        disabled={loading}
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full py-4 rounded-lg font-semibold text-white transition ${loading
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-blue-600 hover:bg-blue-700 active:scale-95"
                            }`}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </div>

                {message && (
                    <p
                        className={`mt-6 text-center text-sm font-medium ${message.includes("successful")
                            ? "text-green-600"
                            : "text-red-600"
                            }`}
                    >
                        {message}
                    </p>
                )}

                <p className="mt-6 text-center text-gray-600">
                    Don’t have an account?{" "}
                    <a href="/register" className="text-blue-600 hover:underline font-medium">
                        Register now
                    </a>
                </p>
            </form>
        </div>
    );
}

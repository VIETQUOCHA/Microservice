"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [user, setUser] = useState<string | null>(null);

  // Lấy trạng thái đăng nhập từ API
  const fetchUser = async () => {
    try {
      const res = await fetch("/api/user/me", {
        credentials: "include",
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data.username);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const handleLogout = async () => {
    await fetch("/api/user/logout", {
      method: "POST",
      credentials: "include",
    });
    setUser(null);
  };

  return (
    <nav className="flex justify-between items-center p-4 bg-gray-100 dark:bg-gray-800">
      <div className="text-xl font-bold">MyApp</div>
      <div className="flex gap-4">
        <Link href="/tasks">
          <button className="px-4 py-2 bg-blue-500 text-white rounded">tasks</button>
        </Link>

        {!user && (
          <>
            <Link href="/login">
              <button className="px-4 py-2 bg-green-500 text-white rounded">Login</button>
            </Link>
            <Link href="/register">
              <button className="px-4 py-2 bg-yellow-500 text-white rounded">Register</button>
            </Link>
          </>
        )}

        {user && (
          <>
            <span className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded">
              Hello, {user}
            </span>
            <button
              className="px-4 py-2 bg-red-500 text-white rounded"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

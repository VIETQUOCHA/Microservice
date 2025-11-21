"use client";

import { useEffect, useState } from "react";

export const dynamic = "force-dynamic";

interface Task {
    id: number;
    title: string;
    description: string;
    done: boolean;
    owner: string;
}

export default function TaskPage() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({ title: "", description: "" });

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const res = await fetch("/api/tasks", { credentials: "include" });
            if (res.ok) {
                const data = await res.json();
                setTasks(data);
            } else if (res.status === 401) {
                alert("Your session has expired!");
                window.location.href = "/login";
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!form.title.trim()) return;

        try {
            const res = await fetch("/api/tasks", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
                credentials: "include",
            });

            if (res.ok) {
                const newTask = await res.json();
                setTasks(prev => [...prev, newTask]);
                setForm({ title: "", description: "" });
            }
        } catch (err) {
            alert("Failed to create task!");
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this task?")) return;
        try {
            const res = await fetch(`/api/tasks/${id}`, {
                method: "DELETE",
                credentials: "include",
            });
            if (res.ok) {
                setTasks(prev => prev.filter(t => t.id !== id));
            }
        } catch (err) {
            alert("Failed to delete!");
        }
    };

    const handleToggleDone = async (task: Task) => {
        try {
            const res = await fetch(`/api/tasks/${task.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...task, done: !task.done }),
                credentials: "include",
            });
            if (res.ok) {
                const updated = await res.json();
                setTasks(prev => prev.map(t => (t.id === updated.id ? updated : t)));
            }
        } catch (err) {
            alert("Failed to update!");
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen text-2xl">
                Loading...
            </div>
        );
    }

    return (
        <div className="p-8 min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            <div className="max-w-6xl mx-auto">

                {/* Add Task Form */}
                <form
                    onSubmit={handleSubmit}
                    className="bg-white p-8 rounded-2xl shadow-xl mb-12 max-w-2xl mx-auto"
                >
                    <h2 className="text-2xl font-bold mb-6">Add New Task</h2>

                    <input
                        type="text"
                        name="title"
                        placeholder="Task title"
                        value={form.title}
                        onChange={handleChange}
                        required
                        className="w-full p-4 border mb-4 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />

                    <textarea
                        name="description"
                        placeholder="Description (optional)"
                        value={form.description}
                        onChange={handleChange}
                        rows={3}
                        className="w-full p-4 border mb-6 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none"
                    />

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-bold"
                    >
                        Add Task
                    </button>
                </form>

                {/* Task List */}
                {tasks.length === 0 ? (
                    <p className="text-center text-3xl text-gray-600">
                        No tasks yet
                    </p>
                ) : (
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {tasks.map((task) => (
                            <div
                                key={task.id}
                                className={`p-8 rounded-2xl shadow-2xl border-l-8 transition-all hover:scale-105 ${task.done
                                    ? "bg-green-50 border-green-500"
                                    : "bg-white border-blue-500"
                                    }`}
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <h3
                                        className={`text-2xl font-bold ${task.done
                                            ? "line-through text-green-700"
                                            : "text-gray-800"
                                            }`}
                                    >
                                        {task.title}
                                    </h3>

                                    <input
                                        type="checkbox"
                                        checked={task.done}
                                        onChange={() => handleToggleDone(task)}
                                        className="w-8 h-8 text-green-600 rounded focus:ring-green-500 cursor-pointer"
                                    />
                                </div>

                                {task.description && (
                                    <p className="text-gray-700 mb-6 text-lg">
                                        {task.description}
                                    </p>
                                )}

                                <div className="flex justify-between text-sm text-gray-500 mb-6">
                                    <span>ID: {task.id}</span>
                                    <span className="font-bold text-blue-600">
                                        {task.owner}
                                    </span>
                                </div>

                                <button
                                    onClick={() => handleDelete(task.id)}
                                    className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-bold transition"
                                >
                                    Delete Task
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

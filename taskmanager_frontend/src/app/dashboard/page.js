"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getTodos, createTodo, deleteTodo } from "../../../utils/api";

export default function DashboardPage() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState(""), [desc, setDesc] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return router.push("/login");
    fetchTodos(token);
  }, []);

  async function fetchTodos(token) {
    try {
      const data = await getTodos(token);
      if (Array.isArray(data)) setTodos(data);
      else if (data?.todos) setTodos(data.todos);
    } catch {
      setError("Failed to load todos");
    }
  }

  async function addTodo(e) {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!title.trim()) return;

    const res = await createTodo(token, { title, description: desc });
    if (res.id) {
      setTodos([...todos, res]);
      setTitle("");
      setDesc("");
    }
  }

  async function removeTodo(id) {
    const token = localStorage.getItem("token");
    await deleteTodo(token, id);
    setTodos(todos.filter((t) => t.id !== id));
  }

  function handleLogout() {
    localStorage.removeItem("token");
    router.push("/login");
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>📋 Dashboard</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Create new todo */}
      <form onSubmit={addTodo} style={{ marginBottom: 20 }}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required />
        <input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Description" />
        <button type="submit">➕ Add</button>
      </form>

      {/* Todos as cards */}
      <div style={{ display: "grid", gap: "15px" }}>
        {todos.length > 0 ? (
          todos.map((t) => (
            <div key={t.id} style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "15px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
            }}>
              <h3>{t.title}</h3>
              <p>{t.description || "No description"}</p>
              <div style={{ display: "flex", gap: "10px" }}>
                <button onClick={() => router.push(`/dashboard/view/${t.id}`)}> View</button>
                <button onClick={() => router.push(`/dashboard/edit/${t.id}`)}> Edit</button>
                <button onClick={() => removeTodo(t.id)}> Delete</button>
              </div>
            </div>
          ))
        ) : (
          <p>No todos yet.</p>
        )}
      </div>

      <button onClick={handleLogout} style={{ marginTop: 20 }}>🚪 Logout</button>
    </div>
  );
}

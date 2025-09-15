"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditTodo() {
  const { id } = useParams();
  const router = useRouter();
  const [title, setTitle] = useState(""), [desc, setDesc] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return router.push("/login");
    fetch(`http://localhost:3000/api/v1/todos/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(d => { setTitle(d.title); setDesc(d.description || ""); });
  }, [id]);

  const save = async e => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    await fetch(`http://localhost:3000/api/v1/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ title, description: desc })
    });
    router.push("/dashboard");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>✏️ Edit Todo</h1>
      <form onSubmit={save}>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" required />
        <input value={desc} onChange={e => setDesc(e.target.value)} placeholder="Description" />
        <button type="submit">Save</button>
      </form>
      <button onClick={() => router.push("/dashboard")}>⬅ Back</button>
    </div>
  );
}

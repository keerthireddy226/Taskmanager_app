"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function ViewTodo() {
  const { id } = useParams();
  const router = useRouter();
  const [todo, setTodo] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return router.push("/login");
    fetch(`http://localhost:3000/api/v1/todos/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(setTodo);
  }, [id]);

  if (!todo) return <p>Loading...</p>;

  return (
    <div style={{ padding: 20 }}>
      <h1>📌 Todo Details</h1>
      <p><b>ID:</b> {todo.id}</p>
      <p><b>Title:</b> {todo.title}</p>
      <p><b>Description:</b> {todo.description || "No description"}</p>
      <button onClick={() => router.push("/dashboard")}>⬅ Back</button>
    </div>
  );
}

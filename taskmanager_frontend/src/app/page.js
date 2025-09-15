import Link from "next/link";

export default function Home() {
  return (
    <div style={{ padding: 20 }}>
      <h1>🚀 Task Manager</h1>
      <p>
        <Link href="/login">🔑 Login</Link> |{" "}
        <Link href="/signup">📝 Signup</Link>
      </p>
    </div>
  );
}

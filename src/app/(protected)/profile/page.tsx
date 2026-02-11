"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const { data: session } = useSession();
  const router = useRouter();

  if (!session) return null;

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#e6f7f9",
      }}
    >
      <div
        style={{
          padding: "40px",
          borderRadius: "20px",
          background: "white",
          textAlign: "center",
        }}
      >
        <img
          src={session.user?.image || ""}
          alt="Profile"
          style={{ borderRadius: "50%", width: 80, marginBottom: 16 }}
        />
        <h2>{session.user?.name}</h2>
        <p>{session.user?.email}</p>

        <button
          onClick={() => router.push("/")}
          style={{ marginTop: 20 }}
        >
          Continue to Home
        </button>

        <br />

        <button
          onClick={() => signOut()}
          style={{ marginTop: 12, color: "red" }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

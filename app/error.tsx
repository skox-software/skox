"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main style={{ background: "#000", color: "#fff", minHeight: "100vh", padding: "20vh 6vw" }}>
      <h1 style={{ fontSize: 48, lineHeight: 1.1 }}>Something broke on our end.</h1>
      <button onClick={reset} type="button" style={{ background: "#fff", color: "#000", borderRadius: 99, padding: "14px 24px", marginTop: 32, cursor: "pointer" }}>
        Try again
      </button>
    </main>
  );
}

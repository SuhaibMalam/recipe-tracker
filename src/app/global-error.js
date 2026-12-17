"use client";

// Last resort: shown when the root layout itself fails, so it can't rely on
// the app's stylesheet or fonts.
export default function GlobalError({ retry }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#fdf6ec",
          color: "#3b2424",
          fontFamily: "Georgia, serif",
          textAlign: "center",
        }}
      >
        <title>Something went wrong · Recipe Tracker</title>
        <main role="alert" style={{ padding: 24 }}>
          <h1>Something boiled over</h1>
          <p>The app hit an error on our side. Trying again usually sorts it out.</p>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              marginTop: 16,
              padding: "12px 20px",
              border: 0,
              borderRadius: 8,
              background: "#a9553a",
              color: "#fdf6ec",
              font: "inherit",
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}

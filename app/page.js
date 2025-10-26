export default function Home() {
  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#f6f6f6",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{
        background: "white",
        padding: "2rem 3rem",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
        textAlign: "center"
      }}>
        <h1 style={{ color: "#0070f3", fontSize: "2.2rem", marginBottom: "1rem" }}>
          Hola Mundo desde Next.js
        </h1>
        <p style={{ fontSize: "1.1rem", color: "#444" }}>
          Ejemplo para la actividad de comparación de frameworks frontend.
        </p>
      </div>
    </div>
  );
}
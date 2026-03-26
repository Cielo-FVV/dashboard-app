export default function MapView() {
  const destination = "-17.371222,-66.116361"; // Coordenadas de mi casa

  return (
    <div className="card">
      <h2>Mapa de ubicación</h2>

      <div style={{ marginBottom: "15px", display: "flex", gap: "10px" }}>
        <button
          onClick={() =>
            window.open(
              `https://www.google.com/maps/dir/?api=1&destination=${destination}&travelmode=driving`,
              "_blank"
            )
          }
        >
          🚗 Auto
        </button>
        <button
          onClick={() =>
            window.open(
              `https://www.google.com/maps/dir/?api=1&destination=${destination}&travelmode=walking`,
              "_blank"
            )
          }
        >
          🚶 A pie
        </button>
      </div>

      <iframe
        width="100%"
        height="400"
        style={{ border: 0, borderRadius: "10px" }}
        loading="lazy"
        src={`https://www.google.com/maps?q=${destination}&output=embed`}
      ></iframe>
      <p style={{ marginTop: "10px" }}>Ubicación: Mi casita </p>
    </div>
  );
}
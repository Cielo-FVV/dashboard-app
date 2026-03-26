import StatCard from "./StatCard";

export default function Dashboard({ products }) {

  const categories = ["Electrónica", "Alimentos", "Ropa"];

  const getStockByCategory = (cat) =>
    products
      .filter(p => p.category === cat)
      .reduce((acc, p) => acc + Number(p.stock || 0), 0);

  const getColor = (stock) => {
    if (stock < 20) return "red";
    if (stock < 50) return "orange";
    return "green";
  };

  return (
    <div>
      <h2>Dashboard</h2>

      {/* MÉTRICAS */}
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <StatCard
          title="Total Productos"
          value={products.length}
          color="blue"
        />

        <StatCard
          title="Total Stock"
          value={products.reduce((acc, p) => acc + Number(p.stock || 0), 0)}
          color="purple"
        />
      </div>

      {/* STOCK POR CATEGORÍA */}
      <div style={{ marginTop: "20px" }}>
        <div className="card">
          <h3>Stock por Categoría</h3>

          {categories.map((cat) => {
            const stock = getStockByCategory(cat);

            return (
              <p key={cat} style={{ color: getColor(stock) }}>
                {cat}: {stock}
                {stock < 20 && " ⚠ Bajo stock"}
              </p>
            );
          })}
        </div>
      </div>

      {/* GRÁFICO SIMPLE */}
      <div style={{ marginTop: "20px" }}>
        <div className="card">
          <h3>Gráfico de Stock</h3>

          {categories.map((cat) => {
            const stock = getStockByCategory(cat);

            return (
              <div key={cat} style={{ marginBottom: "10px" }}>
                <span>{cat}</span>
                <div style={{ height: "10px", background: "#ccc" }}>
                  <div style={{
                    width: `${stock}%`,
                    height: "100%",
                    background: "blue"
                  }}></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
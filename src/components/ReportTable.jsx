export default function ReportTable({ products, deleteProduct }) {
  const getStockClass = (stock) => {
    if (stock <= 5) return "low-stock";
    if (stock <= 15) return "medium-stock";
    return "high-stock";
  };

  return (
    <div className="card">
      <h2>Reportes</h2>
      {products.length === 0 ? (
        <p>No hay productos</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Categoría</th>
              <th>Stock</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>${p.price.toFixed(2)}</td>
                <td>{p.category}</td>
                <td className={getStockClass(p.stock)}>{p.stock}</td>
                <td>
                  <button
                    onClick={() => {
                      if (window.confirm("¿Eliminar producto?")) {
                        deleteProduct(p.id);
                      }
                    }}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
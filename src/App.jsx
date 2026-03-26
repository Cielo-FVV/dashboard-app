import { useState } from "react";
import Dashboard from "./components/Dashboard.jsx";
import ProductForm from "./components/ProductForm.jsx";
import ReportTable from "./components/ReportTable.jsx"; // <- CORRECTO
import MapView from "./components/MapView.jsx";
import "./styles.css";

function App() {
  const [section, setSection] = useState("dashboard");
  const [products, setProducts] = useState([]);

  const addProduct = (product) => {
    setProducts([...products, product]);
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>Mi Dashboard</h2>
        <button onClick={() => setSection("dashboard")}>Dashboard</button>
        <button onClick={() => setSection("form")}>Formulario</button>
        <button onClick={() => setSection("report")}>Reporte</button>
        <button onClick={() => setSection("map")}>Mapa</button>
      </div>

      {/* Contenido */}
      <div className="content">
        {section === "dashboard" && <Dashboard products={products} />}
        {section === "form" && <ProductForm addProduct={addProduct} />}
        {section === "report" && (
          <ReportTable products={products} deleteProduct={deleteProduct} />
        )}
        {section === "map" && <MapView />}
      </div>
    </div>
  );
}

export default App;
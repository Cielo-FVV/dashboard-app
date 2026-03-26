import React from "react";

export default function ProductForm({ addProduct }) {
  return (
    <div className="card">
      <h2>Formulario</h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();

          const formData = new FormData(e.target);

          const name = formData.get("name").trim();
          const price = Number(formData.get("price"));
          const category = formData.get("category");
          const stock = Number(formData.get("stock"));

          if (!name || !price) {
            alert("Completa los campos obligatorios");
            return;
          }

          if (isNaN(price) || price < 0) {
            alert("Precio debe ser un número válido mayor o igual a 0");
            return;
          }

          if (isNaN(stock) || stock < 0) {
            alert("Stock debe ser un número válido mayor o igual a 0");
            return;
          }

          if (!category) {
            alert("Selecciona una categoría");
            return;
          }

          addProduct({ id: Date.now(), name, price, category, stock });
          alert("Producto guardado ");
          e.target.reset();
        }}
      >
        {/* NOMBRE */}
        <input name="name" placeholder="Nombre del producto" />

        {/* PRECIO NUMÉRICO MAS FLECHITAS  */}
        <input
          name="price"
          type="number"
          placeholder="Precio"
          min="0"
          step="0.01"
        />

        {/* CATEGORÍA DROPDOWN */}
        <select name="category" defaultValue="">
          <option value="" disabled>
            Selecciona categoría
          </option>
          <option value="Electrónica">Electrónica</option>
          <option value="Alimentos">Alimentos</option>
          <option value="Ropa">Ropa</option>
        </select>

        {/* STOCK NUMÉRICO FLECHITAS */}
        <input
          name="stock"
          type="number"
          placeholder="Stock"
          min="0"
          step="1"
        />

        <button type="submit">Guardar</button>
      </form>
    </div>
  );
}
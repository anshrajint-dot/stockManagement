import { useState } from "react";

export default function SalesEntry() {
  const [form, setForm] = useState({
    product: "",
    quantity: "",
    price: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    alert("Sale recorded!");
  };

  return (
    <div className="main-content">
      <h1>Sales Entry</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="product"
          placeholder="Product Name"
          onChange={handleChange}
          required
        />

        <input
          name="quantity"
          type="number"
          placeholder="Quantity"
          onChange={handleChange}
          required
        />

        <input
          name="price"
          type="number"
          placeholder="Price"
          onChange={handleChange}
          required
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

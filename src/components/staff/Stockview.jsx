export default function StockView() {
  const stock = [
    { id: 1, name: "Product A", qty: 50 },
    { id: 2, name: "Product B", qty: 20 }
  ];

  return (
    <div className="main-content">
      <h1>Stock View</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Product</th>
            <th>Quantity</th>
          </tr>
        </thead>
        <tbody>
          {stock.map(item => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.qty}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const Dashboard = ({ products }) => {
  return (
    <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
      {products.map((item) => (
        <div>
          <h3>Product Name: {item.name}</h3>
          <p>Price:{item.price}</p>
          <p>Available Quantity:{item.stock}</p>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;

function App() {
  const products = [
    { id: 1, name: "Wireless Headphones", price: "₹4,999", emoji: "🎧" },
    { id: 2, name: "Smart Watch", price: "₹2,999", emoji: "⌚" },
    { id: 3, name: "Bluetooth Speaker", price: "₹1,999", emoji: "🔊" },
    { id: 4, name: "Gaming Mouse", price: "₹1,499", emoji: "🖱️" },
  ];

  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#f8fafc", minHeight: "100vh" }}>
      <nav style={{ background: "#0f172a", color: "white", padding: "16px 24px", display: "flex", justifyContent: "space-between" }}>
        <h2>ShopEasy</h2>
        <div>Cart 🛒</div>
      </nav>

      <section style={{ textAlign: "center", padding: "50px 20px", background: "linear-gradient(135deg,#2563eb,#7c3aed)", color: "white" }}>
        <h1>Welcome to ShopEasy</h1>
        <p>Small ecommerce website deployed on Kubernetes</p>
      </section>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px", padding: "30px" }}>
        {products.map((product) => (
          <div key={product.id} style={{ background: "white", borderRadius: "14px", padding: "20px", boxShadow: "0 6px 20px rgba(0,0,0,0.08)", textAlign: "center" }}>
            <div style={{ fontSize: "60px" }}>{product.emoji}</div>
            <h3>{product.name}</h3>
            <p style={{ color: "#475569" }}>{product.price}</p>
            <button style={{ padding: "10px 16px", background: "#22c55e", color: "white", border: "none", borderRadius: "8px", cursor: "pointer" }}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
import { useState, useEffect } from "react";

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");

  // Add Item
  const addItem = () => {
    if (!name) return;

    const newItem = {
      id: Date.now(),
      name,
      status: "available",
      claimedAt: null,
    };

    setItems([...items, newItem]);
    setName("");
  };

  // Claim Item
  const claimItem = (id) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          if (item.status !== "available") {
            alert("Item not available");
            return item;
          }

          return {
            ...item,
            status: "claimed",
            claimedAt: Date.now(),
          };
        }
        return item;
      })
    );
  };

  // Mark as Sold
  const markSold = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: "sold" } : item
      )
    );
  };

  // Ghost Buyer (auto expire after 20 sec)
  useEffect(() => {
    const interval = setInterval(() => {
      setItems((prev) =>
        prev.map((item) => {
          if (
            item.status === "claimed" &&
            Date.now() - item.claimedAt > 20000
          ) {
            return { ...item, status: "available", claimedAt: null };
          }
          return item;
        })
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dorm Marketplace</h1>

      <input
        placeholder="Enter item name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={addItem}>Add Item</button>

      <h2>Items</h2>

      {items.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid gray",
            margin: "10px",
            padding: "10px",
          }}
        >
          <p>{item.name}</p>
          <p>Status: {item.status}</p>

          {item.status === "available" && (
            <button onClick={() => claimItem(item.id)}>
              Claim Item
            </button>
          )}

          {item.status !== "sold" && (
            <button onClick={() => markSold(item.id)}>
              Mark as Sold
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;
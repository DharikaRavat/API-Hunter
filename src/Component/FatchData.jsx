import axios from "axios";
import { useState, useEffect } from "react";

function FatchData() {

  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setData(res.data))
      .catch((err) => console.log("Error fetching data:", err));
  }, []);

  return (
    <>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Product List</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
        {data.map((el) => (
          <div key={el.id} style={{ border: "1px solid #ddd", borderRadius: "10px", padding: "15px", textAlign: "center" }}>
            <h2>{el.id}</h2>
            <img src={el.image} alt="" style={{ width: "180px", height: "200px", objectFit: "contain" }} />
            <h3>{el.title}</h3>
            <p style={{ fontSize: "15px", color: "#373737ff" }}>{el.description.slice(0, 150)}...</p>
            <p style={{ fontWeight: "bold" }}>₹ {el.price}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default FatchData;

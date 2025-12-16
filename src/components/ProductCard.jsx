// src/components/ProductCard.jsx
import React from "react";

function ProductCard({ name, price, isAvailable }) {
  // Format harga jadi Rupiah
  const formattedPrice = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
  }).format(price);

  return (
    <>
      <div
        style={{
          border: "2px solid white",
          borderRadius: "10px",
          padding: "20px",
          margin: "10px auto",
          width: "250px",
          backgroundColor: "#111",
          color: "white",
          textAlign: "center",
        }}
      >
        <h2>{name}</h2>
        {isAvailable ? (
          <p style={{ color: "lime" }}>{formattedPrice}</p>
        ) : (
          <p style={{ color: "gray" }}>Stok Habis</p>
        )}
      </div>
    </>
  );
}

export default ProductCard;

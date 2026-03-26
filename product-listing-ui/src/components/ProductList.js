import React, { useState } from "react";
import ProductCard from "./ProductCard";

const productsData = [
  { id: 1, name: "Laptop", price: 1200, category: "Electronics", image: process.env.PUBLIC_URL + '/images/laptop.jpg' },
  { id: 2, name: "Shirt", price: 30, category: "Clothing", image: process.env.PUBLIC_URL + '/images/shirt.jpg' },
  { id: 3, name: "Headphones", price: 100, category: "Electronics", image: process.env.PUBLIC_URL + '/images/headphones.jpg' },
  { id: 4, name: "Shoes", price: 80, category: "Clothing", image: process.env.PUBLIC_URL + '/images/shoes.jpeg' },
  { id: 5, name: "Watch", price: 150, category: "Accessories", image: process.env.PUBLIC_URL + '/images/watch.jpg' }
];

const ProductList = () => {
  const [filter, setFilter] = useState("All");

  const filteredProducts =
    filter === "All"
      ? productsData
      : productsData.filter((p) => p.category === filter);

  return (
    <div>
      <h2>Products</h2>
      <div style={{ marginBottom: "15px" }}>
        <label>Filter by Category: </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Accessories">Accessories</option>
        </select>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
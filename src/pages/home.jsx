import { useEffect, useState } from "react";
import Card from "../components/card";
import axios from "axios";
// API =>  https://fakestoreapi.com/products

export default function Home() {
  const [products, setProducts] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data));
  });

  useEffect(() => {
    if (inputValue === "") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(
        products.filter((product) =>
          product.title.toLowerCase().includes(inputValue.toLowerCase())
        )
      );
    }
  }, [inputValue, products]);

  return (
    <div className="container p-4 d-flex flex-column gap-4 align-items-center">
      <h2 className="fw-bold">Search for a Product</h2>
      <input
        type="text"
        className="form-control w-50"
        placeholder="Search for products..."
        onChange={(e) => setInputValue(e.target.value)}
      />
      <div className="products" style={productsStyle}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <Card
              name={product.title}
              image={product.image}
              price={product.price}
              id={product.id}
            />
          ))
        ) : (
          <p>No Matched Products</p>
        )}
      </div>
    </div>
  );
}

const productsStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 24%)",
  gridTemplateRows: "auto",
  gap: "1%",
};

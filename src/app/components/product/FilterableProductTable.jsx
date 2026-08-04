"use client";
import { useState } from "react";
import { data } from "../product/data";
import "./product.css";
function SearchBar({ onFilterChange }) {
  const [searchText, setSearchText] = useState("");
  const [inStock, setInStock] = useState(false);
  const trigerFilterChange = ({ searchText, inStock }) => {
    onFilterChange({ searchText, inStock });
  };
  const filterChange = (e) => {
    onFilterChange({
      searchText: e.target.value,
      inStock,
    });
    setSearchText(e.target.value);
  };

  const inStockChange = (e) => {
    // console.log('Before InStock',inStock);
    // console.log("After InStock", inStock);
    const checked=e.target.checked;
    setInStock(checked);
    onFilterChange({
      searchText,
      inStock: checked,
    });
    console.log("In Stock", checked);

    // const checked = e.target.checked;

    // setInStock(checked);

    // onFilterChange({
    //   searchText,
    //   inStock: checked,
    // });

    // console.log("In Stock:", checked);
  };
  return (
    <div>
      <form>
        <input
          type="text"
          placeholder="Search..."
          value={searchText}
          onChange={filterChange}
        />
        <br />
        <input type="checkbox" checked={inStock} onChange={inStockChange} />
        &nbsp;
        <label>Only show products in stock</label>
      </form>
    </div>
  );
}

export function ProductTable({ products }) {
  return (
    <div>
      <h3> Name Price</h3>
      {Object.entries(products).map(([category, items]) => (
        <ProductCategoryRow key={category} title={category} products={items} />
      ))}
      {/* <ProductCategoryRow products={products}  /> */}
    </div>
  );
}
export function ProductCategoryRow({ title, products }) {
  return (
    <div>
      <h4>{title} </h4>
      {products.map((product) => (
        <ProductRow key={product.name} product={product} />
      ))}
    </div>
  );
}
export function ProductRow({ product }) {
  const productRow = product.stocked ? (
    product.name
  ) : (
    <div>
      <span className="product-name" style={{ color: "red" }}>
        {product.name} {product.price}
      </span>
      <span className="product-name" style={{ color: "red" }}>
        {" "}
        {product.price}
      </span>
    </div>
  );
  return <div>{productRow}</div>;
}
export default function FilterableProductTable() {
  const [filters, setFilters] = useState({
    searchText: "",
    inStock: false,
  });

  const products = useMemo(() => {
    return data.reduce((groups, product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(filters.searchText.toLowerCase());

      const matchesStock = !filters.inStock || product.stocked;

      if (!matchesSearch || !matchesStock) {
        return groups;
      }

      if (!groups[product.category]) {
        groups[product.category] = [];
      }

      groups[product.category].push(product);

      return groups;
    }, {});
  }, [filters]);

  const onFilterChange = (newFilters) => {
    setFilters(newFilters);
  };
  return (
    <div>
      <h1>Filterable Product Table</h1>
      <SearchBar onFilterChange={onFilterChange} />
      <ProductTable products={products} />
    </div>
  );
}

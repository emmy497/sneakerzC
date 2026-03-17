import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import ProductCards from "../Component/ProductCards";
import api from "../assets/api";
import Pagination from "../Component/Pagination";
import SkeletonCard from "../Component/SkeletonCard";

function CategoryPage() {
  const { gender } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const res = await api.get("/products");
        setProducts(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Failed to load products", err);
      }
    };

    getProducts();
  }, [gender]);

  const filteredProducts = products.filter(
    (product) => product.category === gender,
  );
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;
  const start = (currentPage - 1) * itemsPerPage;
  const paged = filteredProducts.slice(start, start + itemsPerPage);

  return (
    <>
      <h1 className="text-3xl font-bold mb-8 capitalize text-center mt-4">
        {gender} Shoes
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-8 py-6 max-w-7xl mx-auto lg:px-8 px-4 md:mt-8">
        {loading ? (
          Array.from({ length: itemsPerPage }).map((_, i) => (
            <SkeletonCard key={i} />
          ))
        ) : paged.length === 0 ? (
          <p>No product found.</p>
        ) : (
          paged.map((product) => (
            <ProductCards key={product._id} product={product} />
          ))
        )}
      </div>

      {!loading && (
        <Pagination
          currentPage={currentPage}
          totalItems={filteredProducts.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      )}
    </>
  );
}

export default CategoryPage;

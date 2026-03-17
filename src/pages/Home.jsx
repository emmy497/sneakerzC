import ProductCards from "../Component/ProductCards";
import { useState } from "react";

import React, { useEffect } from "react";
import api from "../assets/api";
import Pagination from "../Component/Pagination";
import SkeletonCard from "../Component/SkeletonCard";

function Home() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProducts = async () => {
      const products = await api.get("/products");
      setProducts(products.data);
      setLoading(false);
    };

    getProducts();
  }, []);
  const start = (currentPage - 1) * itemsPerPage;
  const paged = products.slice(start, start + itemsPerPage);
  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-8 py-6 max-w-7xl mx-auto lg:px-8 px-4 md:mt-8">
        {loading
          ? Array.from({ length: itemsPerPage }).map((_, i) => (
              <SkeletonCard key={i} />
            ))
          : paged.map((product) => (
              <ProductCards key={product._id} product={product} />
            ))}
      </div>

      {!loading && (
        <Pagination
          currentPage={currentPage}
          totalItems={products.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      )}
    </>
  );
}

export default Home;

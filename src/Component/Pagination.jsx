import React from "react";

export default function Pagination({
  currentPage,
  totalItems,
  itemsPerPage,
  onPageChange,
}) {
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const pages = [];
  for (let i = 1; i <= totalPages; i++) pages.push(i);

  if (totalPages === 1) return null;

  return (
    <div className="flex items-center justify-center gap-2 mt-6 pb-6 font-semibold">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        className="px-3 py-1 rounded-md cursor-pointer shadow-lg"
        disabled={currentPage === 1}
      >
        Prev
      </button>

      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`px-3 py-1 rounded-md cursor-pointer shadow-lg ${p === currentPage ? "bg-orange-500 text-white" : ""}`}
        >
          {p}
        </button>
      ))}

      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        className="px-3 py-1 rounded-md cursor-pointer shadow-lg"
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
}

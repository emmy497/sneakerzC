
import { NavLink } from 'react-router-dom'


function ProductCards({product}) {
  return (
  <NavLink 
  to={`/product/${product._id}`}
  className="group block max-w-sm rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl">
    { /* image wrapper */ }
    <div className="overflow-hidden">
      <img src={product.images[0]} alt="" 
      className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105"/>
    </div>

    {/* Product info */}
    <div className="p-5 space-y-2">
      <h3 className="text-gray-500 font-medium text-lg group-hover:text-black transition">{product.name} </h3>

      <p className="text-2xl font-bold text-gray-900">${product.price}</p>
    </div>
  </NavLink>
  );
}

export default ProductCards;
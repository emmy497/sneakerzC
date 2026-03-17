import { useParams } from "react-router-dom";
import { useState, useContext, useEffect } from "react";
import { CartContext } from "../Component/contexts/CartContext";
import api from "../assets/api";

function SingleProduct() {
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [quantity, setQuantity] = useState(1);

  const { id } = useParams();

  useEffect(() => {
    const getProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
        setMainImage(res.data.images?.[0] || "");
      } catch (err) {
        console.error("Failed to load product", err);
      }
    };

    if (id) getProduct();
  }, [id]);

  const handleClick = () => {
    if (!product) return;
    addToCart(product, quantity);
    setQuantity(1);
  };

  if (!product) return <div className="max-w-4xl mx-auto p-6">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto px-6 py-4 md:py-10 grid lg:grid-cols-2 gap-12">
      <div>
        <div className="w-full">
          <div className="aspect-square md:aspect-4/3 lg:aspect-square overflow-hidden rounded-2xl min-h-[410]">
            <img
              src={mainImage}
              alt={product?.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="flex gap-4 mt-6 justify-center">
          {product?.images?.map((image, index) => (
            <img
              key={index}
              className={`w-20 h-20 object-cover rounded-lg cursor-pointer border-2 transition  ${mainImage === image ? "border-[#ff7d1a] scale-105" : "border-transparent"}`}
              src={image}
              onClick={() => setMainImage(image)}
              alt=""
            />
          ))}
        </div>
      </div>

      <div className="lg:mt-[10%]">
        <p className="text-[#ff7d1a] uppercase text-sm font-bold tracking-widest">
          {product?.brand}
        </p>
        <h1 className="text-4xl font-bold mt-4">{product?.name}</h1>
        <p className="text-gray-500 mt-6">{product?.description}</p>

        <div className="mt-6">
          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold">{product?.price}</span>
            <span className="bg-black text-white text-sm px-2 py-1 rounded-md">
              50%
            </span>
          </div>

          <p className="text-gray-400">{product?.price}</p>
        </div>

        <div className="mt-8 flex flex-col lg:flex-row gap-4">
          <div className="flex items-center justify-between bg-gray-100 px-4 py-3 rounded-xl lg:w-40">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="text-orange-500 text-xl font-bold cursor-pointer"
            >
              -
            </button>
            <span>{quantity}</span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="text-orange-500 text-xl font-bold cursor-pointer"
            >
              +
            </button>
          </div>

          <button
            onClick={handleClick}
            className="flex-1 shrink-0 bg-orange-500 py-3 rounded-xl font-bold flex items-center justify-center gap-3 cursor-pointer shadow-md hover:shadow-xl transition duration-300 text-white"
          >
            <img src="/images/icon-cart.svg" className="w-5" alt="" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default SingleProduct;

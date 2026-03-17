import { NavLink, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { CartContext } from "./contexts/CartContext";
import { AuthContext } from "./contexts/AuthContext";
import { AiOutlineClose } from "react-icons/ai";
import { FiTrash2 } from "react-icons/fi";

function Navbar() {
  const { cart, removeFromCart } = useContext(CartContext);

  const [showCart, setShowCart] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="relative flex items-center justify-between py-8 px-6 md:px-0 md:border-b md:border-gray-200 max-w-7xl mx-auto">
      <NavLink className="block md:hidden">
        <img src="/images/icon-menu.svg" alt="menu bar" />
      </NavLink>

      <NavLink className="ml-4" to="/">
        <img src="/images/logo.svg" alt="" />
      </NavLink>

      <div className="hidden md:flex gap-16 ml-30  text-gray-500">
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-black font-bold" : "hover:text-black"
          }
          to="/category/men"
        >
          Men
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-black font-bold" : "hover:text-black"
          }
          to="/category/women"
        >
          Women
        </NavLink>
      </div>

      <div className="flex ml-auto gap-8 items-center">
        {user ? (
          <>
            <button
              onClick={() => setShowCart(!showCart)}
              className="relative cursor-pointer"
            >
              <img src="/images/icon-cart.svg" alt="" />

              {totalItems > 0 && (
                <span className="absolute -top-2 -right-3 bg-orange-500 text-xs text-white font-bold px-2 py-0.5 rounded-full">
                  {totalItems}
                </span>
              )}
            </button>

            <div className="flex items-center gap-3">
              <span className="hidden md:inline text-sm font-medium">
                {user.name || user.email}
              </span>
              <button
                onClick={handleLogout}
                className="text-sm text-gray-600 cursor-pointer"
              >
                Logout
              </button>
              <img
                className="w-10 rounded-full"
                src={user.avatar || "/images/image-avatar.png"}
                alt=""
              />
            </div>
          </>
        ) : (
          <NavLink
            to="/login"
            className="text-orange-500 font-medium hover:underline"
          >
            Login
          </NavLink>
        )}

        {showCart && (
          <div className="absolute right-0 top-14 w-80 bg-white shadow-xl rounded-xl p-4 z-50  ">
            <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-3">
              <h3 className="font-bold">Cart</h3>
              <button
                onClick={() => setShowCart(false)}
                aria-label="Close cart"
                className="text-black cursor-pointer"
              >
                <AiOutlineClose size={18} />
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="text-center ">Your cart is empty</p>
            ) : (
              <>
                <div className="py-4 space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between"
                    >
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-14 h-14 rounded-lg object-cover"
                      />

                      <div className="text-sm">
                        <p>{item.name}</p>
                        <p className="text-gray-500">
                          x {item.quantity}
                          <span className="font-bold text-black ml-4">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </p>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="cursor-pointer text-gray-600 hover:text-red-600"
                        aria-label={`Remove ${item.name}`}
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>

                {/*TOTAL*/}
                <div className="flex justify-between font-bold border-t border-gray-100 pt-4 mt-2">
                  <span>Total</span>
                  <span>
                    $
                    {cart
                      .reduce(
                        (sum, item) => sum + item.price * item.quantity,
                        0,
                      )
                      .toFixed(2)}
                  </span>
                </div>

                <button className="w-full bg-orange-500 hover:bg-orange-600 transition text-white py-3 rounded-xl font-bold mt-4 shadow-md cursor-pointer">
                  Checkout
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;

import "./App.css";
import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import About from "./pages/About";
import Collection from "./pages/Collection";
import Contact from "./pages/Contact";
import Navbar from "./Component/Navbar";
import Product from "./Component/Product";
import { ToastContainer } from "react-toastify";
import CategoryPage from "./pages/CategoryPage";
import RequireAuth from "./Component/RequireAuth";
import SignUp from "./pages/SignUp";
import LogIn from "./pages/LogIn";
import SingleProduct from "./pages/SingleProduct";

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <ToastContainer position="top-center" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/collection" element={<Collection />} />

        <Route
          path="/product/:id"
          element={
            <RequireAuth>
              <SingleProduct />
            </RequireAuth>
          }
        />
        <Route
          path="/category/:gender"
          element={
            <RequireAuth>
              <CategoryPage />
            </RequireAuth>
          }
        />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<LogIn />} />
      </Routes>
    </div>
  );
}

export default App;

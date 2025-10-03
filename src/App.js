import "./App.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contact";
import Profile from "./pages/profile";
import ProductDetails from "./pages/productDetails";
import EditProfile from "./pages/editProfile";
import NotFound from "./pages/notFound";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import { createContext, useState } from "react";
import { Cart } from "./pages/cart";

export const Data = createContext();

function App() {
  const [fname, setFName] = useState("Fibronia");
  const [sname, setSName] = useState("Shenoua");
  const [email, setEmail] = useState("fibronia@gmail.com");
  const [phoneNumber, setPhoneNumber] = useState("013422647");
  const [list, setList] = useState([]);


  return (
    <Data.Provider
      value={{
        fname,
        setFName,
        sname,
        setSName,
        email,
        setEmail,
        phoneNumber,
        setPhoneNumber,
        list,
        setList
      }}
    >
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/editProfile" element={<EditProfile />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </Data.Provider>
  );
}

export default App;

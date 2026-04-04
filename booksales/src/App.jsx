import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Contact from "./pages/auth/contact";
import Team from "./pages/auth/team";
import Product from "./pages/auth/product";
import Header from "./component/shared/Header";
import Footer from "./component/shared/Footer";

function App() {  

  return (
    <>
        <BrowserRouter>
        <Header/>
          <Routes>
            <Route index element={<Home/>} />
            <Route path="product" element={<Product/>} />
            <Route path="team" element={<Team/>} />
            <Route path="Login" element={<Login/>} />
            <Route path="Register" element={<Register/>} />
            <Route path="contact" element={<Contact/>} />
          </Routes>
        <Footer/>.
        </BrowserRouter>
         
      {/* SMOOTH SCROLL */}
      <style>{`html { scroll-behavior: smooth; }`}</style>
    </>
  );
}

export default App;

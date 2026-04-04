import { Link } from "react-router";

export default function Header() {
  return (
    <>
      {/* HEADER / NAVBAR */}
      <div className="container">
        <header className="d-flex flex-wrap align-items-center justify-content-between py-3 mb-4 border-bottom">
          {/* KIRI: Logo + Nama */}
          <a
            href="#home"
            className="d-flex align-items-center text-decoration-none"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/29/29302.png"
              alt="logo"
              width="40"
              height="40"
              className="me-2"
            />
            <span className="fs-4 fw-bold">Toko Buku</span>
          </a>

          {/* TENGAH: MENU */}
          <ul className="nav nav-pills">
            <li className="nav-item">
              <Link to="/" className="nav-link active">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/product" className="nav-link">
                Book
              </Link>
            </li>
            <li className="nav-item"> 
              <Link to="/Team" className="nav-link">
                Team
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/contact" className="nav-link">
                Contact  
              </Link>
            </li>
          </ul>

          {/* KANAN: LOGIN & REGISTER */}
          <div>
            <Link to="/login">
              <button className="btn btn-outline-primary me-2">Login</button>
            </Link> 
            <Link to="/Register">
            <button className="btn btn-primary">Register</button>
            </Link>
          </div>
        </header>
      </div>
    </>
  );
}

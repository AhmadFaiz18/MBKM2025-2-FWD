export default function Footer(){
    return(
    <>
    {/* FOOTER */}
      <div className="container">
        <footer className="py-3 my-4 bg-primary text-light rounded">
          <ul className="nav justify-content-center border-bottom pb-3 mb-3">
            <li className="nav-item">
              <a href="#home" className="nav-link px-2 text-light">
                Beranda
              </a>
            </li>
            <li className="nav-item">
              <a href="#books" className="nav-link px-2 text-light">
                Koleksi
              </a>
            </li>
            <li className="nav-item">
              <a href="#team" className="nav-link px-2 text-light">
                Tim
              </a>
            </li>
            <li className="nav-item">
              <a href="#contact" className="nav-link px-2 text-light">
                Kontak
              </a>
            </li>
          </ul>
          <p className="text-center text-light">
            © 2025 Toko Buku. Semua hak dilindungi.
          </p>
        </footer>
      </div> 
    </>
    );
}
function App() {
  // Data buku berbeda
  const books = [
    {
      title: "Laskar Pelangi",
      desc: "Buku inspiratif tentang semangat anak-anak di Belitung.",
      available: "Tersedia",
    },
    {
      title: "Bumi Manusia",
      desc: "Kisah perjuangan seorang pribumi di masa kolonial.",
      available: "Tersedia",
    },
    {
      title: "Negeri 5 Menara",
      desc: "Petualangan persahabatan dan mimpi di pondok pesantren.",
      available: "Tersedia",
    },
    {
      title: "5 CM",
      desc: "Cerita tentang persahabatan dan pendakian Gunung Semeru.",
      available: "Tersedia",
    },
    {
      title: "Sang Pemimpi",
      desc: "Melanjutkan kisah Laskar Pelangi tentang mimpi dan harapan.",
      available: "Tersedia",
    },
    {
      title: "Dilan 1990",
      desc: "Romansa remaja yang manis dan menghibur.",
      available: "Tersedia",
    },
  ];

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
              <a href="#home" className="nav-link active">
                Beranda
              </a>
            </li>
            <li className="nav-item">
              <a href="#books" className="nav-link">
                Buku
              </a>
            </li>
            <li className="nav-item">
              <a href="#team" className="nav-link">
                Tim
              </a>
            </li>
            <li className="nav-item">
              <a href="#contact" className="nav-link">
                Kontak
              </a>
            </li>
          </ul>

          {/* KANAN: LOGIN & REGISTER */}
          <div>
            <button className="btn btn-outline-primary me-2">Masuk</button>
            <button className="btn btn-primary">Daftar</button>
          </div>
        </header>
      </div>

      {/* HOME / HERO SECTION */}
      <section id="home" className="container col-xxl-8 px-4 py-5">
        <div className="row flex-lg-row-reverse align-items-center g-5 py-5">
          <div className="col-10 col-sm-8 col-lg-6">
            <img
              src="src/assets/Hero-book.jpg"
              className="d-block mx-lg-auto img-fluid rounded-5"
              alt="Hero"
              width="1000"
              height="1000"
              loading="lazy"
            />
          </div>
          <div className="col-lg-6">
            <h1 className="display-5 fw-bold lh-1 mb-3">
              Temukan Buku Favoritmu Berikutnya
            </h1>
            <p className="lead">
              Jelajahi koleksi buku kami, dari best seller hingga karya
              tersembunyi. Belanja online dan nikmati pengiriman cepat langsung
              ke rumahmu.
            </p>
            <div className="d-grid gap-2 d-md-flex justify-content-md-start">
              <button className="btn btn-primary btn-lg px-4 me-md-2">
                Belanja Sekarang
              </button>
              <button className="btn btn-outline-secondary btn-lg px-4">
                Pelajari Lebih Lanjut
              </button>
            </div>
          </div>
        </div>
      </section>

     ` {/* BOOKS / PRODUCT SECTION */}
      <section id="books" className="py-5 text-center container">
        <div className="row py-lg-5">
          <div className="col-lg-6 col-md-8 mx-auto">
            <h1 className="fw-light">Buku Unggulan Kami</h1>
            <p className="lead text-body-secondary">
              Telusuri pilihan buku terbaik kami, dipilih khusus untuk semua
              kalangan pembaca.
            </p>
            <p>
              <a href="#" className="btn btn-primary my-2">
                Lihat Koleksi
              </a>
              <a href="#" className="btn btn-secondary my-2">
                Lihat Penawaran
              </a>
            </p>
          </div>
        </div>

        <div className="album py-5 bg-body-tertiary">
          <div className="container">
            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
              {books.map((book, idx) => (
                <div className="col" key={idx}>
                  <div className="card shadow-sm">
                    <svg
                      aria-label={`Placeholder: ${book.title}`}
                      className="bd-placeholder-img card-img-top"
                      width="100%"
                      height="225"
                      xmlns="http://www.w3.org/2000/svg"
                      role="img"
                      preserveAspectRatio="xMidYMid slice"
                    >
                      <title>{book.title}</title>
                      <rect width="100%" height="100%" fill="#55595c"></rect>
                      <text
                        x="50%"
                        y="50%"
                        fill="#eceeef"
                        dy=".3em"
                        textAnchor="middle"
                      >
                        {book.title}
                      </text>
                    </svg>
                    <div className="card-body">
                      <p className="card-text">{book.desc}</p>
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="btn-group">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-secondary"
                          >
                            Lihat
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-secondary"
                          >
                            Beli
                          </button>
                        </div>
                        <small className="text-body-secondary">
                          {book.available}
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>`

      {/* TEAM SECTION */}
      <section id="team" className="py-5 bg-light">
        <div className="container text-center">
          <h2 className="mb-4">Kenali Tim Kami</h2>
          <div className="row row-cols-1 row-cols-md-3 g-4">
            {[{ name: "Alice" }, { name: "Bob" }, { name: "Charlie" }].map(
              (member, idx) => (
                <div className="col" key={idx}>
                  <div className="card h-100 shadow-sm">
                    <div className="card-body">
                      <h5 className="card-title">{member.name}</h5>
                      <p className="card-text">
                        Anggota tim kami yang berdedikasi untuk membuat semuanya
                        mungkin.
                      </p>
                    </div>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-5">
        <div className="container">
          <h2 className="text-center mb-4">Hubungi Kami</h2>
          <div className="row justify-content-center">
            <div className="col-md-6">
              <form>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    Nama
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    placeholder="Nama Anda"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    placeholder="email@contoh.com"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="message" className="form-label">
                    Pesan
                  </label>
                  <textarea
                    className="form-control"
                    id="message"
                    rows="4"
                    placeholder="Tulis pesan Anda"
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  Kirim Pesan
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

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

      {/* SMOOTH SCROLL */}
      <style>{`html { scroll-behavior: smooth; }`}</style>
    </>
  );
}

export default App;

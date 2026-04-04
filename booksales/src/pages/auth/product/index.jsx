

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


export default function Product() {
    return (
      <>
      {/* BOOKS / PRODUCT SECTION */}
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
      </section>
      </>
    );
}
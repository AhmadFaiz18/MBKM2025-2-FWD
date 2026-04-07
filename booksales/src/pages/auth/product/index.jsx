import booksData from "../../../utils/books";
import { useState } from "react";

export default function Product() {
  const [books, setBooks] = useState(booksData);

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

            {/*  BUTTON TAMBAH (HOOKS) */}
            <button
              className="btn btn-success my-2"
              onClick={() =>
                setBooks([
                  ...books,
                  {
                    id: books.length + 1,
                    title: "Buku Baru",
                    author: "Anonim",
                    year: 2024,
                    desc: "Buku hasil penambahan",
                  },
                ])
              }
            >
              Tambah Buku
            </button>
          </div>
        </div>

        <div className="album py-5 bg-body-tertiary">
          <div className="container">
            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
              {books.map((book) => (
                <div className="col" key={book.id}>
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
                      <h5>{book.title}</h5>
                      <p className="card-text">{book.desc}</p>

                      {/*  TAMBAHAN SESUAI DATA */}
                      <small>
                        {book.author} - {book.year}
                      </small>

                      <div className="d-flex justify-content-between align-items-center mt-2">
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